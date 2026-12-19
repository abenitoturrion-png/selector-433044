#!/bin/bash

# Check Permit2 on Base mainnet
RPC="https://mainnet.base.org"

# Try to get the contract code
curl -s -X POST "$RPC" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","method":"eth_getCode","params":["0x000000000022D473030F116dDEE9F6B43aC78BA3","latest"],"id":1}' | head -100

