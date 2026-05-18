---
title: Issuer quickstart — tokenise your first asset
description: End-to-end guide to issuing an RWA token on Stellar
---

# Issuer quickstart

**Wave issue #8 (Trivial / 100 pts)**: End-to-end tutorial — tokenise a bond,
restrict to whitelisted wallets, and list on Soroswap.

## Prerequisites

- Freighter wallet installed
- Stellar testnet account funded via [friendbot](https://friendbot.stellar.org)
- Node.js 20+

## Step 1 — Deploy compliance contract

```bash
git clone https://github.com/stellarrwa/contracts && cd contracts
cargo build --target wasm32-unknown-unknown --release

soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/rwa_compliance.wasm \
  --network testnet \
  --source-account YOUR_SECRET_KEY
# → COMPLIANCE_CONTRACT_ID=CA...
```

## Step 2 — Deploy lifecycle contract

```bash
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/rwa_lifecycle.wasm \
  --network testnet \
  --source-account YOUR_SECRET_KEY
# → LIFECYCLE_CONTRACT_ID=CB...
```

Initialise with your compliance contract:

```bash
soroban contract invoke --id $LIFECYCLE_CONTRACT_ID \
  --fn init \
  --arg YOUR_ADMIN_ADDRESS \
  --arg $COMPLIANCE_CONTRACT_ID \
  --network testnet
```

## Step 3 — Start the backend

```bash
git clone https://github.com/stellarrwa/backend && cd backend
cp .env.example .env
# Fill in COMPLIANCE_CONTRACT_ID, LIFECYCLE_CONTRACT_ID, ISSUER_SECRET_KEY
npm install && npm run dev
```

## Step 4 — Whitelist your first investor

```bash
curl -X POST http://localhost:3001/api/assets/ASSET_ID/whitelist \
  -H "Content-Type: application/json" \
  -d '{"address":"GINVESTOR...","jurisdiction":"US"}'
```

## Step 5 — Mint tokens

Open the frontend dashboard at `http://localhost:3000`, connect Freighter, and mint
your first tokens. Only whitelisted addresses can receive them.

## Step 6 — List on Soroswap

Create a liquidity pair on [Soroswap](https://soroswap.finance) using your RWA token
and USDC. The compliance contract ensures only whitelisted wallets can hold the token.
