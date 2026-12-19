// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Script} from "forge-std/Script.sol";
import {Recolector} from "../src/Recolector.sol";
import {Delegado} from "../src/Delegado.sol";

contract Deploy is Script {
    function run() external returns (Recolector, Delegado) {
        address beneficiario = vm.envAddress("BENEFICIARIO");
        address operador = vm.envAddress("OPERADOR");
        vm.startBroadcast(vm.envUint("DEPLOYER_PK"));
        Recolector r = new Recolector(beneficiario, operador);
        Delegado d = new Delegado(beneficiario, operador);
        vm.stopBroadcast();
        return (r, d);
    }
}
