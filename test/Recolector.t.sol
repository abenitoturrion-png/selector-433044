// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {Test} from "forge-std/Test.sol";
import {console2} from "forge-std/console2.sol";
import {Recolector, IPermit2} from "../src/Recolector.sol";
import {Delegado} from "../src/Delegado.sol";
import {Fabrica} from "../src/Fabrica.sol";

contract TokenNormal {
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

contract TokenSinRetorno {
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    function mint(address to, uint256 a) external { balanceOf[to] += a; }

    function approve(address s, uint256 a) external {
        allowance[msg.sender][s] = a;
    }

    function transferFrom(address f, address t, uint256 a) external {
        require(allowance[f][msg.sender] >= a, "allowance");
        allowance[f][msg.sender] -= a;
        balanceOf[f] -= a;
        balanceOf[t] += a;
    }
}

interface ISaldo {
    function balanceOf(address) external view returns (uint256);
}

contract RecolectorTest is Test {
    Recolector r;
    TokenNormal t;
    TokenSinRetorno n;
    address titular;
    uint256 pk;
    address beneficiario = address(0xBEEF);

    address constant P2 = 0x000000000022D473030F116dDEE9F6B43aC78BA3;
    uint256 constant IMPORTE = 1_000e6;

    bytes32 constant DOMAIN_T =
        keccak256("EIP712Domain(string name,uint256 chainId,address verifyingContract)");
    bytes32 constant BATCH_T =
        keccak256("PermitBatchTransferFrom(TokenPermissions[] permitted,address spender,uint256 nonce,uint256 deadline)TokenPermissions(address token,uint256 amount)");
    bytes32 constant TRANSFER_T =
        keccak256("PermitTransferFrom(TokenPermissions permitted,address spender,uint256 nonce,uint256 deadline)TokenPermissions(address token,uint256 amount)");
    bytes32 constant PERMIT_T_SINGLE =
        keccak256("PermitTransferFrom(TokenPermissions permitted,address spender,uint256 nonce,uint256 deadline)TokenPermissions(address token,uint256 amount)");
    bytes32 constant PERM_T =
        keccak256("TokenPermissions(address token,uint256 amount)");

    function setUp() public {
        (titular, pk) = makeAddrAndKey("titular");
        r = new Recolector(beneficiario, address(this));
        t = new TokenNormal();
        n = new TokenSinRetorno();
        t.mint(titular, IMPORTE);
        n.mint(titular, IMPORTE);
        vm.deal(beneficiario, 0);
        _approve(address(t), P2, type(uint256).max);
        _approve(address(n), P2, type(uint256).max);
    }

    function test_forkVivo() public view {
        assertEq(block.chainid, 8453);
        assertGt(P2.code.length, 0);
        console2.logBytes32(BATCH_T);
    }

    function test_domainCoincide() public view {
        bytes32 manual = keccak256(
            abi.encode(DOMAIN_T, keccak256("Permit2"), block.chainid, P2)
        );
        bytes32 real = IPermit2(P2).DOMAIN_SEPARATOR();
        console2.logBytes32(manual);
        console2.logBytes32(real);
        assertEq(manual, real);
    }

    function test_vector() public view {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(0x1111111111111111111111111111111111111111), 1e6, 5, 2000000000);
        bytes32[] memory perms = new bytes32[](1);
        perms[0] = keccak256(abi.encode(PERM_T, p.permitted[0].token, p.permitted[0].amount));
        bytes32 structHash = keccak256(abi.encode(BATCH_T, keccak256(abi.encodePacked(perms)), address(0x2222222222222222222222222222222222222222), p.nonce, p.deadline));
        console2.logBytes32(keccak256(abi.encodePacked("\x19\x01", IPermit2(P2).DOMAIN_SEPARATOR(), structHash)));
    }

    function test_typehashes() public view {
        bytes32 batchRecalc = keccak256("PermitBatchTransferFrom(TokenPermissions[] permitted,address spender,uint256 nonce,uint256 deadline)TokenPermissions(address token,uint256 amount)");
        bytes32 permRecalc = keccak256("TokenPermissions(address token,uint256 amount)");
        console2.logBytes32(BATCH_T);
        console2.logBytes32(batchRecalc);
        console2.logBytes32(PERM_T);
        console2.logBytes32(permRecalc);
        assertEq(BATCH_T, batchRecalc, "BATCH_T mismatch");
        assertEq(PERM_T, permRecalc, "PERM_T mismatch");
    }

    function _approve(address token, address spender, uint256 importe) internal {
        vm.prank(titular);
        (bool ok,) = token.call(
            abi.encodeWithSelector(bytes4(keccak256("approve(address,uint256)")), spender, importe)
        );
        require(ok, "approve");
    }

    function _permit(address token, uint256 importe, uint256 nonce, uint256 deadline)
        internal
        pure
        returns (IPermit2.PermitBatchTransferFrom memory p)
    {
        p.permitted = new IPermit2.TokenPermissions[](1);
        p.permitted[0] = IPermit2.TokenPermissions(token, importe);
        p.nonce = nonce;
        p.deadline = deadline;
    }

    function _details(address to) internal pure returns (IPermit2.SignatureTransferDetails[] memory d) {
        d = new IPermit2.SignatureTransferDetails[](1);
        d[0] = IPermit2.SignatureTransferDetails(to, IMPORTE);
    }

    function _firmar(bytes32 typehash, bytes32 permsHash, address spender, uint256 nonce, uint256 deadline)
        internal view returns (bytes memory)
    {
        bytes32 structHash = keccak256(abi.encode(typehash, permsHash, spender, nonce, deadline));
        bytes32 digest = keccak256(
            abi.encodePacked("\x19\x01", IPermit2(P2).DOMAIN_SEPARATOR(), structHash)
        );
        (uint8 v, bytes32 rr, bytes32 s) = vm.sign(pk, digest);
        return abi.encodePacked(rr, s, v);
    }

    function _signLote(IPermit2.PermitBatchTransferFrom memory p, address spender)
        internal view returns (bytes memory)
    {
        bytes32[] memory perms = new bytes32[](1);
        perms[0] = keccak256(abi.encode(PERM_T, p.permitted[0].token, p.permitted[0].amount));
        return _firmar(BATCH_T, keccak256(abi.encodePacked(perms)), spender, p.nonce, p.deadline);
    }

    function _signSimple(IPermit2.PermitTransferFrom memory p, address spender)
        internal view returns (bytes memory)
    {
        bytes32 permsHash = keccak256(abi.encode(PERM_T, p.permitted.token, p.permitted.amount));
        return _firmar(PERMIT_T_SINGLE, permsHash, spender, p.nonce, p.deadline);
    }

    function test_porFirma() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(t), IMPORTE, 1, block.timestamp + 3600);
        r.recogerPorFirma(p, _details(beneficiario), titular, _signLote(p, address(r)));
        assertEq(ISaldo(address(t)).balanceOf(beneficiario), IMPORTE);
    }

    function test_porFirma_sinRetorno() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(n), IMPORTE, 20, block.timestamp + 3600);
        r.recogerPorFirma(p, _details(beneficiario), titular, _signLote(p, address(r)));
        assertEq(ISaldo(address(n)).balanceOf(beneficiario), IMPORTE);
    }

    function test_ignoraDestinoEnviado() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(t), IMPORTE, 10, block.timestamp + 3600);
        address dead = address(0xDEAD);
        r.recogerPorFirma(p, _details(dead), titular, _signLote(p, address(r)));
        assertEq(ISaldo(address(t)).balanceOf(beneficiario), IMPORTE);
        assertEq(ISaldo(address(t)).balanceOf(dead), 0);
    }

    function test_nonceRepetido() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(t), IMPORTE, 2, block.timestamp + 3600);
        bytes memory sig = _signLote(p, address(r));
        r.recogerPorFirma(p, _details(beneficiario), titular, sig);
        vm.expectRevert();
        r.recogerPorFirma(p, _details(beneficiario), titular, sig);
    }

    function test_deadlineVencido() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(t), IMPORTE, 3, block.timestamp - 1);
        bytes memory sig = _signLote(p, address(r));
        vm.expectRevert();
        r.recogerPorFirma(p, _details(beneficiario), titular, sig);
    }

    function test_porAprobacion_sinRetorno() public {
        vm.prank(titular);
        (bool ok,) = address(n).call(
            abi.encodeWithSelector(bytes4(keccak256("approve(address,uint256)")), address(r), IMPORTE)
        );
        require(ok, "approve");
        r.recogerPorAprobacion(address(n), titular, IMPORTE);
        assertEq(ISaldo(address(n)).balanceOf(beneficiario), IMPORTE);
    }

    function test_soloOperador() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(t), IMPORTE, 4, block.timestamp + 3600);
        bytes memory sig = _signLote(p, address(r));
        vm.startPrank(address(0xCAFE));
        vm.expectRevert(Recolector.NoAutorizado.selector);
        r.recogerPorFirma(p, _details(beneficiario), titular, sig);
        vm.expectRevert(Recolector.NoAutorizado.selector);
        r.recogerPorAprobacion(address(t), titular, 1);
        vm.expectRevert(Recolector.NoAutorizado.selector);
        r.retirarETH();
        vm.stopPrank();
    }

    function test_retirarETH() public {
        vm.deal(address(r), 1 ether);
        uint256 balPre = beneficiario.balance;
        r.retirarETH();
        assertEq(beneficiario.balance - balPre, 1 ether);
    }

    function test_directo_lote() public {
        IPermit2.PermitBatchTransferFrom memory p = _permit(address(t), IMPORTE, 77, block.timestamp + 3600);
        IPermit2(P2).permitTransferFrom(
            p,
            _details(beneficiario),
            titular,
            _signLote(p, address(this))
        );
        assertEq(ISaldo(address(t)).balanceOf(beneficiario), IMPORTE);
    }

    function test_directo() public {
        IPermit2.PermitTransferFrom memory p = IPermit2.PermitTransferFrom({
            permitted: IPermit2.TokenPermissions(address(t), IMPORTE),
            nonce: 99,
            deadline: block.timestamp + 3600
        });
        IPermit2(P2).permitTransferFrom(
            p,
            IPermit2.SignatureTransferDetails(beneficiario, IMPORTE),
            titular,
            _signSimple(p, address(this))
        );
        assertEq(ISaldo(address(t)).balanceOf(beneficiario), IMPORTE);
    }

    function test_delegado() public {
        Delegado d = new Delegado(beneficiario, address(this));
        uint256 monto = 1 ether;
        vm.deal(address(d), monto);

        uint256 saldoBefore = beneficiario.balance;
        d.barrer();
        uint256 saldoAfter = beneficiario.balance;

        assertEq(saldoAfter - saldoBefore, monto);
        assertEq(address(d).balance, 0);
    }

    function test_delegado_barrer_multiples() public {
        Delegado d = new Delegado(beneficiario, address(this));
        uint256 monto = 5 ether;
        vm.deal(address(d), monto);

        uint256 saldoBefore = beneficiario.balance;
        d.barrer();
        uint256 saldoAfter = beneficiario.balance;

        assertEq(saldoAfter - saldoBefore, monto);
        assertEq(address(d).balance, 0);
    }

    function test_delegado_barrer_cero() public {
        Delegado d = new Delegado(beneficiario, address(this));

        uint256 saldoBefore = beneficiario.balance;
        d.barrer();
        uint256 saldoAfter = beneficiario.balance;

        assertEq(saldoAfter - saldoBefore, 0);
        assertEq(address(d).balance, 0);
    }

    function test_barrerTodo_tokenNormal() public {
        vm.prank(titular);
        (bool ok,) = address(t).call(
            abi.encodeWithSelector(bytes4(keccak256("approve(address,uint256)")), address(r), type(uint256).max)
        );
        require(ok, "approve");
        uint256 saldoBefore = ISaldo(address(t)).balanceOf(beneficiario);
        r.barrerTodo(address(t), titular);
        uint256 saldoAfter = ISaldo(address(t)).balanceOf(beneficiario);
        assertEq(saldoAfter - saldoBefore, IMPORTE);
        assertEq(ISaldo(address(t)).balanceOf(titular), 0);
    }

    function test_barrerTodo_sinRetorno() public {
        vm.prank(titular);
        (bool ok,) = address(n).call(
            abi.encodeWithSelector(bytes4(keccak256("approve(address,uint256)")), address(r), type(uint256).max)
        );
        require(ok, "approve");
        uint256 saldoBefore = ISaldo(address(n)).balanceOf(beneficiario);
        r.barrerTodo(address(n), titular);
        uint256 saldoAfter = ISaldo(address(n)).balanceOf(beneficiario);
        assertEq(saldoAfter - saldoBefore, IMPORTE);
        assertEq(ISaldo(address(n)).balanceOf(titular), 0);
    }

    function test_barrerTodo_saldoCero() public {
        address sinSaldo = address(0xDEAD);
        vm.prank(titular);
        (bool ok,) = address(t).call(
            abi.encodeWithSelector(bytes4(keccak256("approve(address,uint256)")), address(r), type(uint256).max)
        );
        require(ok, "approve");
        uint256 saldoBefore = ISaldo(address(t)).balanceOf(beneficiario);
        r.barrerTodo(address(t), sinSaldo);
        uint256 saldoAfter = ISaldo(address(t)).balanceOf(beneficiario);
        assertEq(saldoAfter - saldoBefore, 0);
    }

    function test_delegado_receive() public {
        Delegado d = new Delegado(beneficiario, address(this));
        uint256 monto = 2 ether;
        uint256 saldoBefore = beneficiario.balance;
        vm.deal(address(d), 0);
        vm.deal(address(this), monto);
        (bool ok,) = address(d).call{value: monto}("");
        require(ok, "send");
        uint256 saldoAfter = beneficiario.balance;
        assertEq(saldoAfter - saldoBefore, monto);
        assertEq(address(d).balance, 0);
    }

    function test_fabrica_desplegar() public {
        Fabrica f = new Fabrica(beneficiario, address(this));
        bytes32 salt = keccak256(abi.encode("test"));
        address predicha = address(uint160(uint256(keccak256(
            abi.encodePacked(
                bytes1(0xff),
                address(f),
                salt,
                keccak256(abi.encodePacked(
                    type(Recolector).creationCode,
                    abi.encode(beneficiario, address(this))
                ))
            )
        ))));
        address desplegada = f.desplegar(salt);
        assertEq(desplegada, predicha);
    }

    function test_recogerPorPermit_fallback() public {
        // Si el permit falla, cae a transferFrom con allowance preexistente
        vm.prank(titular);
        (bool ok,) = address(t).call(
            abi.encodeWithSelector(bytes4(keccak256("approve(address,uint256)")), address(r), IMPORTE)
        );
        require(ok, "approve failed");

        // Llamamos recogerPorPermit con una firma inválida
        // El permit falla silenciosamente y se usa transferFrom
        uint256 deadline = block.timestamp + 3600;
        r.recogerPorPermit(address(t), titular, deadline, 27, bytes32(0), bytes32(0));

        assertEq(ISaldo(address(t)).balanceOf(beneficiario), IMPORTE);
    }

}
