'use client'

import { useState } from 'react'
import { InvestorTable } from '@/components/investors/InvestorTable'
import { Plus, Search } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

// Placeholder data for the demo
const placeholderInvestors = [
  { address: 'GABC...1234', status: 'whitelisted' as const, jurisdiction: 'US', addedAt: '2026-01-15' },
  { address: 'GDEF...5678', status: 'pending' as const, jurisdiction: 'UK', addedAt: '2026-02-20' },
  { address: 'GHIJ...9012', status: 'blacklisted' as const, jurisdiction: '—', addedAt: '2026-03-05' },
]

export default function InvestorsPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-100">Investors</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage investor whitelist and compliance status
          </p>
        </div>
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button className="btn-primary">
              <Plus className="h-4 w-4" />
              Add Investor
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
            <Dialog.Content className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-xl">
              <Dialog.Title className="text-lg font-semibold text-slate-100 mb-4">
                Add Investor
              </Dialog.Title>
              <form className="space-y-4" onSubmit={e => { e.preventDefault(); setOpen(false) }}>
                <div>
                  <label className="label">Stellar Address</label>
                  <input className="input font-mono" placeholder="G..." />
                </div>
                <div>
                  <label className="label">Jurisdiction</label>
                  <select className="input">
                    <option>US</option>
                    <option>UK</option>
                    <option>EU</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" className="btn-secondary" onClick={() => setOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Whitelist
                  </button>
                </div>
              </form>
              <Dialog.Close asChild>
                <button className="absolute right-4 top-4 text-slate-400 hover:text-slate-200">
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="input pl-10" placeholder="Search investors..." />
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <InvestorTable
          investors={placeholderInvestors}
          onWhitelist={() => {}}
        />
      </div>
    </div>
  )
}
