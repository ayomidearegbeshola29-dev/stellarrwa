# @stellarrwa/frontend

> Next.js issuer dashboard for creating, managing, and monitoring real-world asset tokens on Stellar.

---

## Features

- **Dashboard** — at-a-glance overview of assets, investors, and compliance status
- **Asset Management** — create, view, and manage tokenized assets
- **Investor Whitelist** — manage KYC/AML compliance with jurisdiction tracking
- **Wallet Integration** — connect Freighter wallet for transaction signing
- **Responsive UI** — dark theme with Radix UI primitives
- **Real-time Data** — TanStack Query for data fetching and caching

---

## Architecture

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with sidebar + header
│   │   ├── page.tsx            # Dashboard page
│   │   ├── assets/page.tsx     # Asset management page
│   │   ├── investors/page.tsx  # Investor whitelist page
│   │   ├── settings/page.tsx   # Network & issuer settings
│   │   ├── providers.tsx       # QueryClient provider
│   │   └── globals.css         # Tailwind + component styles
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   │   └── Header.tsx      # Top bar with wallet connect
│   │   ├── dashboard/
│   │   │   └── StatsGrid.tsx   # KPI stat cards
│   │   ├── assets/
│   │   │   └── AssetCard.tsx   # Asset display card
│   │   └── investors/
│   │       └── InvestorTable.tsx # Investor data table
│   ├── lib/
│   │   └── api.ts              # API client functions
│   └── hooks/
│       └── useWallet.ts        # Freighter wallet hook
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
├── postcss.config.js
└── README.md
```

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev

# Open in browser
open http://localhost:3000
```

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3001` |
| `NEXT_PUBLIC_STELLAR_NETWORK` | Stellar network | `testnet` |
| `NEXT_PUBLIC_STELLAR_RPC_URL` | Stellar RPC endpoint | `https://soroban-testnet.stellar.org` |

## Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Radix UI | Accessible primitives |
| TanStack Query | Server state management |
| Lucide React | Icons |
| @stellar/stellar-sdk | Stellar blockchain SDK |

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run Next.js lint |

## Screenshots

> Dashboard view — *screenshot placeholder*

> Asset management — *screenshot placeholder*

> Investor compliance — *screenshot placeholder*

## Contributing

See the main [StellarRWA Contributing Guide](../README.md#contributing).

## License

MIT
