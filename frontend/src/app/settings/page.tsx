'use client'

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-slate-100">Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Configure issuer profile and network preferences
        </p>
      </div>

      <div className="card space-y-4">
        <h2 className="text-lg font-medium text-slate-200">Network</h2>
        <div>
          <label className="label">Stellar Network</label>
          <select className="input">
            <option value="testnet">Testnet</option>
            <option value="pubnet">Public (Mainnet)</option>
          </select>
        </div>
        <div>
          <label className="label">RPC URL</label>
          <input className="input font-mono" defaultValue="https://soroban-testnet.stellar.org" />
        </div>
      </div>

      <div className="card space-y-4">
        <h2 className="text-lg font-medium text-slate-200">Issuer</h2>
        <div>
          <label className="label">Issuer Public Key</label>
          <input className="input font-mono" placeholder="G..." />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn-primary">Save Changes</button>
      </div>
    </div>
  )
}
