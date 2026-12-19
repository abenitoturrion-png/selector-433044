// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {Recolector, IPermit2} from "../src/Recolector.sol";

contract TokenNormalEth {
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    function mint(address to, uint256 a) external { balanceOf[to] += a; }

    function approve(address s, uint256 a) external returns (bool) {
        allowance[msg.sender][s] = a;
        return true;
    }

    function transferFrom(address f, address t, uint256 a) external returns (bool) {
        require(allowance[f][msg.sender] >= a, "allowance");
        allowance[f][msg.sender] -= a;
        balanceOf[f] -= a;
        balanceOf[t] += a;
        return true;
    }
}

// Sin setUp: el fork de Ethereum requiere desplegar Recolector y los mocks
// DESPUES de createSelectFork, porque el estado de un fork distinto (Base)
// no contiene el codigo desplegado en otro.
contract EthereumForkTest is Test {
    address constant P2 = 0x000000000022D473030F116dDEE9F6B43aC78BA3;
    uint256 constant IMPORTE = 1_000e6;

    bytes32 constant BATCH_T =
        keccak256("PermitBatchTransferFrom(TokenPermissions[] permitted,address spender,uint256 nonce,uint256 deadline)TokenPermissions(address token,uint256 amount)");
    bytes32 constant PERM_T =
        keccak256("TokenPermissions(address token,uint256 amount)");

    function test_forkEthereum() public {
        vm.createSelectFork(vm.envString("RPC_ETHEREUM"));
        assertEq(block.chainid, 1);
        assertGt(P2.code.length, 0);

        address beneficiario = address(0xBEEF);
        (address titular, uint256 pk) = makeAddrAndKey("titular_eth");

        Recolector r = new Recolector(beneficiario, address(this));
        TokenNormalEth tt = new TokenNormalEth();
        tt.mint(titular, IMPORTE);

        vm.prank(titular);
        tt.approve(P2, type(uint256).max);

        IPermit2.PermitBatchTransferFrom memory p = _permitEth(address(tt));
        IPermit2.SignatureTransferDetails[] memory d = _detailsEth(beneficiario);
        bytes memory firma = _signEth(p, address(r), pk);

        r.recogerPorFirma(p, d, titular, firma);
        assertEq(tt.balanceOf(beneficiario), IMPORTE);
    }

    function _permitEth(address token) internal view returns (IPermit2.PermitBatchTransferFrom memory p) {
        p.permitted = new IPermit2.TokenPermissions[](1);
        p.permitted[0] = IPermit2.TokenPermissions(token, IMPORTE);
        p.nonce = 500;
        p.deadline = block.timestamp + 3600;
    }

    function _detailsEth(address beneficiario) internal pure returns (IPermit2.SignatureTransferDetails[] memory d) {
        d = new IPermit2.SignatureTransferDetails[](1);
        d[0] = IPermit2.SignatureTransferDetails(beneficiario, IMPORTE);
    }

    function _signEth(IPermit2.PermitBatchTransferFrom memory p, address spender, uint256 pk)
        internal view returns (bytes memory)
    {
        bytes32[] memory perms = new bytes32[](1);
        perms[0] = keccak256(abi.encode(PERM_T, p.permitted[0].token, p.permitted[0].amount));
        bytes32 structHash = keccak256(
            abi.encode(BATCH_T, keccak256(abi.encodePacked(perms)), spender, p.nonce, p.deadline)
        );
        bytes32 digest = keccak256(
            abi.encodePacked("\x19\x01", IPermit2(P2).DOMAIN_SEPARATOR(), structHash)
        );
        (uint8 v, bytes32 rr, bytes32 s) = vm.sign(pk, digest);
        return abi.encodePacked(rr, s, v);
    }
}
