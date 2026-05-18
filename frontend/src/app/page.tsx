'use client'

import { useQuery } from '@tanstack/react-query'
import { getAssets } from '@/lib/api'
import { AssetCard } from '@/components/assets/AssetCard'
import { Plus } from 'lucide-react'
import { StatsGrid } from '@/components/dashboard/StatsGrid'

export default function DashboardPage() {
  const { data: assets, isLoading, error } = useQuery({
    queryKey: ['assets'],
    queryFn: getAssets,
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100">Dashboard</h1>
          <p className="text-sm text-slate-400 mt-1">
            Overview of your RWA portfolio
          </p>
        </div>
        <button className="btn-primary">
          <Plus className="h-4 w-4" />
          New Asset
        </button>
      </div>

      <StatsGrid />

      <div>
        <h2 className="text-lg font-medium text-slate-200 mb-4">Issued Assets</h2>
        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="card h-32 animate-pulse" />
            ))}
          </div>
        )}
        {error && (
          <div className="card border-red-700 bg-red-900/20 text-red-400">
            Failed to load assets. Is the backend running?
          </div>
        )}
        {assets && assets.length === 0 && (
          <div className="card text-center py-12">
            <p className="text-slate-400">No assets issued yet.</p>
            <button className="btn-primary mt-4">Create your first asset</button>
          </div>
        )}
        {assets && assets.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {assets.map(asset => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
