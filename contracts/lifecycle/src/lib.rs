//! RWA Lifecycle Contract — issuance, transfer, redemption, maturity.
//!
//! Calls the compliance contract before every transfer to enforce restrictions.
//!
//! Wave issue #2 (High / 200 pts): Build full lifecycle contract with forced
//! transfer, redemption, and maturity settlement.

#![no_std]
use soroban_sdk::{contract, contractimpl, Address, Env, Symbol};

#[contract]
pub struct LifecycleContract;

#[contractimpl]
impl LifecycleContract {
    /// Initialise: set admin and link to compliance contract.
    pub fn init(env: Env, admin: Address, compliance: Address) {
        admin.require_auth();
        env.storage().instance().set(&Symbol::new(&env, "admin"), &admin);
        env.storage().instance().set(&Symbol::new(&env, "compliance"), &compliance);
    }

    /// Mint new tokens to an address. Requires whitelist check via compliance.
    /// TODO (Wave #2): implement balance storage + compliance.can_transfer check.
    pub fn mint(env: Env, to: Address, amount: i128) {
        Self::require_admin(&env);
        // TODO (Wave #2): call compliance.can_transfer, update balance, emit MintEvent
    }

    /// Transfer tokens — compliance gated.
    /// TODO (Wave #2): implement.
    pub fn transfer(env: Env, from: Address, to: Address, amount: i128) {
        from.require_auth();
        // TODO (Wave #2): call compliance.can_transfer, update balances, emit TransferEvent
    }

    /// Forced transfer by admin (e.g. court order).
    /// TODO (Wave #2): implement with admin auth.
    pub fn forced_transfer(env: Env, from: Address, to: Address, amount: i128) {
        Self::require_admin(&env);
        // TODO (Wave #2): bypass compliance, emit ForcedTransferEvent
    }

    /// Redeem tokens — burn and trigger settlement.
    /// TODO (Wave #2): implement.
    pub fn redeem(env: Env, from: Address, amount: i128) {
        from.require_auth();
        // TODO (Wave #2): burn tokens, emit RedemptionEvent
    }

    fn require_admin(env: &Env) {
        let admin: Address = env.storage().instance().get(&Symbol::new(env, "admin")).unwrap();
        admin.require_auth();
    }
}
