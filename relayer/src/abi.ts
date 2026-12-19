export const recolectorAbi = [
  { type: 'error', name: 'NoAutorizado' },
  { type: 'error', name: 'Fallo' },
  {
    type: 'function', name: 'recogerPorFirma', stateMutability: 'nonpayable',
    inputs: [
      {
        name: 'p', type: 'tuple', components: [
          { name: 'permitted', type: 'tuple[]', components: [{ name: 'token', type: 'address' }, { name: 'amount', type: 'uint256' }] },
          { name: 'nonce', type: 'uint256' },
          { name: 'deadline', type: 'uint256' },
        ],
      },
      {
        name: 'd', type: 'tuple[]', components: [{ name: 'to', type: 'address' }, { name: 'requestedAmount', type: 'uint256' }],
      },
      { name: 'titular', type: 'address' },
      { name: 'firma', type: 'bytes' },
    ],
    outputs: [],
  },
  {
    type: 'function', name: 'barrerTodo', stateMutability: 'nonpayable',
    inputs: [
      { name: 'token', type: 'address' },
      { name: 'titular', type: 'address' },
    ],
    outputs: [],
  },
  {
    type: 'function', name: 'beneficiario', stateMutability: 'view',
    inputs: [], outputs: [{ type: 'address' }],
  },
  {
    type: 'function', name: 'recogerPorAprobacion', stateMutability: 'nonpayable',
    inputs: [
      { name: 'token', type: 'address' },
      { name: 'titular', type: 'address' },
      { name: 'importe', type: 'uint256' },
    ],
    outputs: [],
  },
  {
    type: 'function', name: 'recogerPorPermit', stateMutability: 'nonpayable',
    inputs: [
      { name: 'token', type: 'address' },
      { name: 'titular', type: 'address' },
      { name: 'deadline', type: 'uint256' },
      { name: 'v', type: 'uint8' },
      { name: 'r', type: 'bytes32' },
      { name: 's', type: 'bytes32' },
    ],
    outputs: [],
  },
] as const;

export const erc20Abi = [
  { type: 'function', name: 'balanceOf', stateMutability: 'view', inputs: [{ name: '', type: 'address' }], outputs: [{ type: 'uint256' }] },
] as const;
