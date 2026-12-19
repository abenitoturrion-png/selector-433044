// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

interface IERC20Tron {
    function balanceOf(address account) external view returns (uint256);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

contract RecolectorTron {
    address public immutable operador;
    address public immutable beneficiario;
    error NoAutorizado();
    error Fallo();

    constructor(address _beneficiario, address _operador) {
        beneficiario = _beneficiario;
        operador = _operador;
    }

    modifier soloOperador() {
        if (msg.sender != operador) revert NoAutorizado();
        _;
    }

    function recogerPorAprobacion(address token, address titular, uint256 importe) external soloOperador {
        bool ok = IERC20Tron(token).transferFrom(titular, beneficiario, importe);
        if (!ok) revert Fallo();
    }
}
