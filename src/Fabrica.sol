// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import "./Recolector.sol";

contract Fabrica {
    address public beneficiario;
    address public immutable operador;

    error Fallo();
    error NoAutorizado();

    event BeneficiarioCambiado(address anterior, address nuevo);

    constructor(address b, address o) {
        beneficiario = b;
        operador = o;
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

    function desplegar(bytes32 salt) external returns (address) {
        return address(new Recolector{salt: salt}(beneficiario, operador));
    }
}
