$env:PATH += ";C:\Users\Administrator\.foundry\bin"
$env:RPC_BASE = (Select-String -Path .env -Pattern '^RPC_BASE=').Line -replace '^RPC_BASE=',''
$env:RPC_ETHEREUM = (Select-String -Path .env -Pattern '^RPC_ETHEREUM=').Line -replace '^RPC_ETHEREUM=',''

forge test --fork-url $env:RPC_BASE --match-path test/Recolector.t.sol -vv
if ($LASTEXITCODE -ne 0) { exit 1 }

forge test --match-path test/EthereumFork.t.sol -vv
