'use client'

import { useWallet } from '@/hooks/useWallet'
import { Wallet } from 'lucide-react'

export function Header() {
  const { address, connected, connect } = useWallet()

  const truncate = (addr: string) =>
    `${addr.slice(0, 4)}...${addr.slice(-4)}`

  return (
    <header className="flex h-14 items-center justify-between border-b border-slate-700 bg-slate-900/80 px-6 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-400">
          Stellar Testnet
        </span>
        <span className="flex h-2 w-2 rounded-full bg-green-500" />
      </div>

      <div className="flex items-center gap-3">
        {connected ? (
          <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5">
            <Wallet className="h-4 w-4 text-green-400" />
            <span className="text-sm font-mono text-slate-200">
              {truncate(address!)}
            </span>
          </div>
        ) : (
          <button onClick={connect} className="btn-primary text-xs">
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  )
}
