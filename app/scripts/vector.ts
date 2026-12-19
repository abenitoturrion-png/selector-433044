import { hashTypedData } from 'viem';
import { construirPermiso, Item } from '../lib/permit2';

const EXPECTED_DIGEST = '0x3a8eca2f442ec8fc26e2e0fedc25146306cb8bd06534f3fbbffcebd7f350fc8a';

const items: Item[] = [
  { token: '0x1111111111111111111111111111111111111111', amount: 1000000n },
];

const permiso = construirPermiso(
  items,
  8453,
  '0x2222222222222222222222222222222222222222',
  { nonce: 5n, deadline: 2000000000n }
);

const digest = hashTypedData({
  domain: permiso.domain,
  types: permiso.types,
  primaryType: permiso.primaryType,
  message: permiso.message,
});

console.log(`Computed:  ${digest}`);
console.log(`Expected:  ${EXPECTED_DIGEST}`);

if (digest === EXPECTED_DIGEST) {
  console.log('✓ Vector check passed: front and contract domains match');
  process.exit(0);
} else {
  console.error('✗ Vector check FAILED: front and contract domains diverge');
  process.exit(1);
}
