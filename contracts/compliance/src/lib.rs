//! RWA Compliance Contract — programmable transfer restrictions.
//!
//! Implements:
//!   - Investor whitelist / blacklist per asset
//!   - Jurisdiction-based transfer rules
//!   - Freeze / unfreeze individual addresses
//!   - Admin-only transfer override
//!
//! Wave issue #1 (High / 200 pts): Implement this full contract.
//! Cross-links: backend whitelist service, frontend investor whitelist page.

#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Map, String, Symbol};

/// Investor status stored per (asset_id, investor_address) pair.
#[contracttype]
#[derive(Clone, PartialEq)]
pub enum InvestorStatus {
    Whitelisted,
    Blacklisted,
    Frozen,
}

#[contract]
pub struct ComplianceContract;

#[contractimpl]
impl ComplianceContract {
    /// Initialise with an admin address.
    pub fn init(env: Env, admin: Address) {
        admin.require_auth();
        env.storage().instance().set(&Symbol::new(&env, "admin"), &admin);
    }

    /// Add an investor to the whitelist for a given asset.
    /// TODO (Wave #1): validate jurisdiction rules, emit event, store status.
    pub fn add_to_whitelist(env: Env, asset_id: Address, investor: Address, jurisdiction: String) {
        Self::require_admin(&env);
        // Store (asset_id, investor) -> Whitelisted
        // Emit whitelist_added event
        // TODO: implement
    }

    /// Blacklist an investor — blocks all transfers.
    pub fn blacklist(env: Env, asset_id: Address, investor: Address) {
        Self::require_admin(&env);
        // TODO (Wave #1): implement
    }

    /// Freeze an address temporarily.
    pub fn freeze(env: Env, asset_id: Address, investor: Address) {
        Self::require_admin(&env);
        // TODO (Wave #1): implement
    }

    /// Check whether a transfer from `from` to `to` for `asset_id` is permitted.
    /// Called by the lifecycle contract before every transfer.
    pub fn can_transfer(env: Env, asset_id: Address, from: Address, to: Address) -> bool {
        // TODO (Wave #1): check whitelist, blacklist, freeze, jurisdiction rules
        false
    }

    fn require_admin(env: &Env) {
        let admin: Address = env.storage().instance().get(&Symbol::new(env, "admin")).unwrap();
        admin.require_auth();
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env};

    #[test]
    fn test_non_whitelisted_cannot_transfer() {
        let env = Env::default();
        let contract_id = env.register_contract(None, ComplianceContract);
        let client = ComplianceContractClient::new(&env, &contract_id);
        let admin = Address::generate(&env);
        env.mock_all_auths();
        client.init(&admin);
        let asset = Address::generate(&env);
        let alice = Address::generate(&env);
        let bob = Address::generate(&env);
        assert!(!client.can_transfer(&asset, &alice, &bob));
    }
}
