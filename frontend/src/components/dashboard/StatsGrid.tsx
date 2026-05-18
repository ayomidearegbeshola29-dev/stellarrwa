'use client'

import { useQuery } from '@tanstack/react-query'
import { getAssets } from '@/lib/api'
import { Coins, Users as UsersIcon, Activity, Shield } from 'lucide-react'

const statCards = [
  { label: 'Total Assets', icon: Coins, color: 'text-blue-400', bg: 'bg-blue-900/20', key: 'assets' },
  { label: 'Total Investors', icon: UsersIcon, color: 'text-purple-400', bg: 'bg-purple-900/20', key: 'investors' },
  { label: 'Transactions', icon: Activity, color: 'text-green-400', bg: 'bg-green-900/20', key: 'txs' },
  { label: 'Compliance Status', icon: Shield, color: 'text-yellow-400', bg: 'bg-yellow-900/20', key: 'compliance' },
]

export function StatsGrid() {
  const { data: assets } = useQuery({ queryKey: ['assets'], queryFn: getAssets })

  const stats = {
    assets: assets?.length ?? 0,
    investors: assets?.reduce((acc, a) => acc + (a.investorCount ?? 0), 0) ?? 0,
    txs: '—',
    compliance: 'Active',
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map(card => {
        const Icon = card.icon
        return (
          <div key={card.key} className="card flex items-center gap-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.bg}`}>
              <Icon className={`h-5 w-5 ${card.color}`} />
            </div>
            <div>
              <p className="text-xs text-slate-400">{card.label}</p>
              <p className="text-xl font-semibold text-slate-100">
                {stats[card.key as keyof typeof stats]}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
