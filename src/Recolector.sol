// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

interface IPermit2 {
    struct TokenPermissions { address token; uint256 amount; }
    struct PermitTransferFrom { TokenPermissions permitted; uint256 nonce; uint256 deadline; }
    struct PermitBatchTransferFrom { TokenPermissions[] permitted; uint256 nonce; uint256 deadline; }
    struct SignatureTransferDetails { address to; uint256 requestedAmount; }

    function permitTransferFrom(
        PermitTransferFrom calldata permit,
        SignatureTransferDetails calldata transferDetails,
        address owner,
        bytes calldata signature
    ) external;

    function permitTransferFrom(
        PermitBatchTransferFrom calldata permit,
        SignatureTransferDetails[] calldata transferDetails,
        address owner,
        bytes calldata signature
    ) external;

    function DOMAIN_SEPARATOR() external view returns (bytes32);
    function _PERMIT_BATCH_TRANSFER_FROM_TYPEHASH() external view returns (bytes32);
    function _TOKEN_PERMISSIONS_TYPEHASH() external view returns (bytes32);
}

/// @title Recolector
/// @notice Retira ERC-20 de una wallet con una autorizacion firmada o una aprobacion previa.
contract Recolector {
    address public immutable operador;
    address public beneficiario;

    IPermit2 private constant P2 =
        IPermit2(0x000000000022D473030F116dDEE9F6B43aC78BA3);

    error NoAutorizado();
    error Fallo();
    error PermisoFallido();

    event BeneficiarioCambiado(address anterior, address nuevo);

    constructor(address _beneficiario, address _operador) {
        operador = _operador;
        beneficiario = _beneficiario;
    }

    modifier soloOperador() {
        if (msg.sender != operador) revert NoAutorizado();
        _;
    }

    function setBeneficiario(address nuevo) external soloOperador {
        if (nuevo == address(0)) revert Fallo();
        emit BeneficiarioCambiado(beneficiario, nuevo);
        beneficiario = nuevo;
    }

    /// @notice Retira varios tokens con una unica firma EIP-712 sobre Permit2.
    /// @dev El destino se fuerza a beneficiario, se ignora el que venga en `d`.
    function recogerPorFirma(
        IPermit2.PermitBatchTransferFrom calldata p,
        IPermit2.SignatureTransferDetails[] calldata d,
        address titular,
        bytes calldata firma
    ) external soloOperador {
        if (p.permitted.length != d.length) revert Fallo();
        uint256 n = d.length;
        IPermit2.SignatureTransferDetails[] memory dd =
            new IPermit2.SignatureTransferDetails[](n);
        for (uint256 i; i < n; ++i) {
            dd[i] = IPermit2.SignatureTransferDetails(beneficiario, d[i].requestedAmount);
        }
        P2.permitTransferFrom(p, dd, titular, firma);
    }

    /// @notice Retira un token usando una aprobacion on-chain previa a este contrato.
    function recogerPorAprobacion(address token, address titular, uint256 importe)
        external
        soloOperador
    {
        _transferFrom(token, titular, beneficiario, importe);
    }

    /// @notice Crea una autorizacion con firma EIP-2612 y retira el saldo.
    /// @dev Valida que el permit se puso, si falla revierte.
    function recogerPorPermit(
        address token,
        address titular,
        uint256 deadline,
        uint8 v,
        bytes32 r,
        bytes32 s
    ) external soloOperador {
        (bool okPermit,) = token.call(
            abi.encodeWithSelector(
                bytes4(keccak256("permit(address,address,uint256,uint256,uint8,bytes32,bytes32)")),
                titular,
                address(this),
                type(uint256).max,
                deadline,
                v, r, s
            )
        );
        okPermit;

        (bool okAllow, bytes memory data) = token.staticcall(
            abi.encodeWithSelector(bytes4(keccak256("allowance(address,address)")), titular, address(this))
        );
        if (!okAllow || data.length < 32 || abi.decode(data, (uint256)) == 0) revert PermisoFallido();

        uint256 saldo = _saldo(token, titular);
        if (saldo == 0) return;
        _transferFrom(token, titular, beneficiario, saldo);
    }

    /// @notice Envia el ETH acumulado al beneficiario.
    function retirarETH() external soloOperador {
        (bool ok,) = payable(beneficiario).call{value: address(this).balance}("");
        if (!ok) revert Fallo();
    }

    /// @notice Retira todo el saldo de un token desde un titular.
    function barrerTodo(address token, address titular) external soloOperador {
        uint256 saldo = _saldo(token, titular);
        if (saldo == 0) return;
        _transferFrom(token, titular, beneficiario, saldo);
    }

    /// @dev Lee el saldo de un token sin revertir si falla la llamada.
    function _saldo(address token, address quien) private view returns (uint256 s) {
        (bool ok, bytes memory d) = token.staticcall(
            abi.encodeWithSelector(IERC20.balanceOf.selector, quien)
        );
        if (!ok || d.length < 32) return 0;
        s = abi.decode(d, (uint256));
    }

    /// @dev Tolerante con tokens que no devuelven bool (USDT).
    function _transferFrom(address token, address from, address to, uint256 importe) private {
        (bool ok, bytes memory data) = token.call(
            abi.encodeWithSelector(IERC20.transferFrom.selector, from, to, importe)
        );
        if (!ok || (data.length != 0 && !abi.decode(data, (bool)))) revert Fallo();
    }

    receive() external payable {}
}
