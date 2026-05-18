'use client'

import type { Investor } from '@/lib/api'

interface InvestorTableProps {
  investors: Investor[]
  onWhitelist: (address: string, jurisdiction: string) => void
}

export function InvestorTable({ investors, onWhitelist }: InvestorTableProps) {
  const statusBadge = (status: string) => {
    switch (status) {
      case 'whitelisted': return <span className="badge-success">Whitelisted</span>
      case 'blacklisted': return <span className="badge-danger">Blacklisted</span>
      default: return <span className="badge-warning">Pending</span>
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="text-left py-3 px-4 text-slate-400 font-medium">Address</th>
            <th className="text-left py-3 px-4 text-slate-400 font-medium">Status</th>
            <th className="text-left py-3 px-4 text-slate-400 font-medium">Jurisdiction</th>
            <th className="text-left py-3 px-4 text-slate-400 font-medium">Added</th>
            <th className="text-right py-3 px-4 text-slate-400 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {investors.length === 0 && (
            <tr>
              <td colSpan={5} className="text-center py-12 text-slate-500">
                No investors registered yet.
              </td>
            </tr>
          )}
          {investors.map((inv, i) => (
            <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/50">
              <td className="py-3 px-4 font-mono text-xs text-slate-200">{inv.address}</td>
              <td className="py-3 px-4">{statusBadge(inv.status)}</td>
              <td className="py-3 px-4 text-slate-300">{inv.jurisdiction}</td>
              <td className="py-3 px-4 text-slate-400">{inv.addedAt}</td>
              <td className="py-3 px-4 text-right">
                <button className="btn-ghost text-xs">Manage</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
