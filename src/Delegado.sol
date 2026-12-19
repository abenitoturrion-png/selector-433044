// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

contract Delegado {
    address public immutable operador;
    address public beneficiario;
    error Fallo();
    error NoAutorizado();

    event BeneficiarioCambiado(address anterior, address nuevo);

    constructor(address _beneficiario, address _operador) {
        beneficiario = _beneficiario;
        operador = _operador;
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

    receive() external payable {
        (bool ok,) = payable(beneficiario).call{value: msg.value}("");
        if (!ok) revert Fallo();
    }

    function barrer() external {
        (bool ok,) = payable(beneficiario).call{value: address(this).balance}("");
        if (!ok) revert Fallo();
    }
}
