'use client'

import type { RWAAsset } from '@/lib/api'
import { Coins, ExternalLink } from 'lucide-react'

interface AssetCardProps {
  asset: RWAAsset
}

export function AssetCard({ asset }: AssetCardProps) {
  return (
    <div className="card group hover:border-stellar-blue/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-stellar-blue/10">
            <Coins className="h-5 w-5 text-stellar-blue" />
          </div>
          <div>
            <p className="font-medium text-slate-100">{asset.name}</p>
            <p className="text-xs font-mono text-slate-400">{asset.symbol}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-400">Supply</span>
          <span className="font-mono text-slate-200">{asset.totalSupply}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Contract</span>
          <span className="font-mono text-xs text-slate-400 truncate max-w-[140px]">
            {asset.contractId}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Investors</span>
          <span className="text-slate-200">{asset.investorCount ?? 0}</span>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button className="btn-ghost flex-1 text-xs">Manage</button>
        <button className="btn-secondary flex-1 text-xs">
          <ExternalLink className="h-3 w-3" />
          View
        </button>
      </div>
    </div>
  )
}
