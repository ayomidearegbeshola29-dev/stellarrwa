'use client'

import { useQuery } from '@tanstack/react-query'
import { getAssets } from '@/lib/api'
import { AssetCard } from '@/components/assets/AssetCard'
import { Plus, Search } from 'lucide-react'

export default function AssetsPage() {
  const { data: assets, isLoading } = useQuery({
    queryKey: ['assets'],
    queryFn: getAssets,
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100">Assets</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your tokenized real-world assets
          </p>
        </div>
        <button className="btn-primary">
          <Plus className="h-4 w-4" />
          Issue Asset
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="input pl-10" placeholder="Search assets..." />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="card h-40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {assets?.map(asset => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      )}
    </div>
  )
}
