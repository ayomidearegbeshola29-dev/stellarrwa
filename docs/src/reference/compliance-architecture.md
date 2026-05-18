---
title: Compliance architecture
description: How the compliance and lifecycle contracts enforce transfer restrictions
---

# Compliance architecture

## Overview

Every RWA token transfer is compliance-gated by the `ComplianceContract`.
The `LifecycleContract` calls `compliance.can_transfer()` before executing
any balance change.

```
lifecycle.transfer(from, to, amount)
         │
         ▼
compliance.can_transfer(asset_id, from, to)
         │
         ├─ from.status == Whitelisted?  → pass
         ├─ to.status == Whitelisted?    → pass
         ├─ either.status == Frozen?     → block
         ├─ either.status == Blacklisted? → block
         └─ jurisdiction_rules(from, to) → pass / block
         │
         ▼
lifecycle updates balances + emits TransferEvent
```

## Investor statuses

| Status | Effect |
|---|---|
| `Whitelisted` | Can send and receive tokens |
| `Blacklisted` | All transfers blocked |
| `Frozen` | Temporary block — admin can unfreeze |
| *(not set)* | Treated as blocked by default |

## Jurisdiction rules (Wave issue #1)

Jurisdiction rules are stored as a `Map<(from_jurisdiction, to_jurisdiction), bool>`
in the compliance contract storage. For example:

```
(US, EU) → true   # US investors can transfer to EU investors
(US, CN) → false  # US → CN transfers blocked
```

## Forced transfer

Admins can bypass compliance via `lifecycle.forced_transfer()` — used for
legal enforcement scenarios (court orders, insolvency). Emits a distinct
`ForcedTransferEvent` for auditability.

## Cross-repo links

- Backend API: `POST /api/assets/:id/whitelist` calls `compliance.add_to_whitelist()`
- Frontend: investor whitelist page (`src/pages/InvestorWhitelist.tsx`)
- Wave issue #1 (High / 200 pts): full implementation of this contract
