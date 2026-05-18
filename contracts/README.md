# @stellarrwa/contracts

Soroban smart contracts powering the StellarRWA protocol.

## Contracts

| Contract | Purpose | Wave issue |
|---|---|---|
| `compliance` | Transfer restrictions: whitelist, blacklist, freeze, jurisdiction | #1 High/200pts |
| `lifecycle` | Issuance, transfer (compliance-gated), forced transfer, redemption | #2 High/200pts |
| `blend-integration` | Use RWA tokens as collateral in Blend lending pools | #6 Medium/150pts |

## Architecture

```
frontend / backend
      │
      ▼
  lifecycle.transfer()
      │ calls before every transfer
      ▼
  compliance.can_transfer()
      │
      ├── whitelist check
      ├── blacklist check
      ├── freeze check
      └── jurisdiction rule check

  blend-integration (separate, cross-ecosystem)
      └── calls Blend pool contracts with RWA collateral
```

## Build & test

```bash
cargo build --target wasm32-unknown-unknown --release
cargo test
```

## Deploy to testnet

```bash
# Deploy compliance first
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/rwa_compliance.wasm --network testnet

# Then lifecycle (needs compliance address)
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/rwa_lifecycle.wasm --network testnet
```

## Cross-repo links
- Contract IDs set in `../backend/.env` as `COMPLIANCE_CONTRACT_ID`, `LIFECYCLE_CONTRACT_ID`
- Backend whitelist service calls `compliance.add_to_whitelist()`
- Frontend mint button calls backend which builds `lifecycle.mint()` transaction
