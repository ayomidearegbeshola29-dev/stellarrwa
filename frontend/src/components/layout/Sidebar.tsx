'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Coins,
  Users,
  Settings,
  ExternalLink,
} from 'lucide-react'

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/assets', label: 'Assets', icon: Coins },
  { href: '/investors', label: 'Investors', icon: Users },
  { href: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex w-64 flex-col border-r border-slate-700 bg-slate-900">
      <div className="flex h-14 items-center gap-2 border-b border-slate-700 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-stellar-blue">
          <span className="text-sm font-bold text-white">R</span>
        </div>
        <span className="font-semibold text-slate-100">StellarRWA</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map(item => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-stellar-blue/10 text-stellar-blue'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-slate-700 p-3">
        <a
          href="https://github.com/ayomidearegbeshola29-dev/stellarrwa"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
        >
          <ExternalLink className="h-4 w-4" />
          GitHub
        </a>
      </div>
    </aside>
  )
}
