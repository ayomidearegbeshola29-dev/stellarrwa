---
title: Security audit readiness checklist
description: Prepare your RWA contracts for a formal Soroban security audit
---

# Security audit readiness checklist

**Wave issue #7 (Trivial / 100 pts)**: Write audit readiness checklist
referencing SDF Audit Bank requirements.

## Pre-audit checklist

### Access control
- [ ] All admin functions gated with `require_auth()`
- [ ] Admin key is a multisig or hardware wallet — never a hot key
- [ ] Admin transfer capability is clearly documented and intentional

### Compliance contract
- [ ] `can_transfer()` returns `false` by default (deny-all baseline)
- [ ] Whitelist, blacklist, and freeze state transitions are mutually exclusive
- [ ] Jurisdiction rules cover all target markets

### Lifecycle contract
- [ ] `mint()` always checks `can_transfer()` for the recipient
- [ ] `transfer()` always checks `can_transfer()` for both parties
- [ ] `forced_transfer()` emits a distinct auditable event
- [ ] `redeem()` correctly burns tokens (balance decremented, supply updated)

### Integer arithmetic
- [ ] No unchecked integer arithmetic — use `checked_add`, `checked_sub`
- [ ] Amount parameters validated: `amount > 0`

### Storage
- [ ] No unbounded storage growth (no push-only Vecs without cleanup)
- [ ] Instance vs persistent storage used correctly

### Tests
- [ ] 100% coverage of all public entry points
- [ ] Edge cases: zero amount, self-transfer, frozen sender, frozen recipient
- [ ] Fuzz tests for transfer amount arithmetic

## Submitting to SDF Audit Bank

The Stellar Development Foundation maintains a list of auditors familiar
with Soroban. See [SDF security resources](https://developers.stellar.org/docs/tools/security)
for the current list and submission process.

## Cross-repo links
- Compliance contract: `../contracts/compliance/src/lib.rs`
- Lifecycle contract: `../contracts/lifecycle/src/lib.rs`
