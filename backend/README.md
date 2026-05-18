# @stellarrwa/backend

> Node.js + Express + Prisma API server for the StellarRWA protocol.  
> Bridges the issuer dashboard with Soroban smart contracts via Stellar RPC.

---

## Features

- **Asset Management** — create, list, and manage tokenized real-world assets
- **KYC/AML Whitelist** — add/remove whitelisted investors with jurisdiction tracking
- **Mint & Freeze** — build Soroban transactions for minting and freezing tokens
- **Health Check** — endpoint monitoring
- **Prisma ORM** — PostgreSQL with full type safety
- **Zod Validation** — runtime request validation

---

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│  Frontend       │────▶│  Backend API     │────▶│  Soroban         │
│  (Next.js)      │     │  (Express)       │     │  Contracts       │
└─────────────────┘     │  :3001           │     └──────────────────┘
                        │                  │
                        │  ┌────────────┐  │
                        │  │  Prisma    │  │
                        │  │  (Postgres)│  │
                        │  └────────────┘  │
                        └──────────────────┘
```

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your database URL and issuer keys

# Push Prisma schema to database
npx prisma db push

# Start development server (hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://rwa:rwa@localhost:5432/stellarrwa` |
| `PORT` | Server port | `3001` |
| `STELLAR_RPC_URL` | Stellar RPC endpoint | `https://soroban-testnet.stellar.org` |
| `STELLAR_NETWORK` | Network passphrase | `testnet` |
| `ISSUER_SECRET_KEY` | Issuer Stellar secret key | — |
| `COMPLIANCE_CONTRACT_ID` | Deployed compliance contract ID | — |
| `LIFECYCLE_CONTRACT_ID` | Deployed lifecycle contract ID | — |
| `FRONTEND_URL` | Allowed CORS origin | `http://localhost:3000` |

## API Endpoints

### Assets

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/assets` | List all assets |
| `GET` | `/api/assets/:id` | Get asset details with investors |
| `POST` | `/api/assets` | Create a new asset |
| `POST` | `/api/assets/:id/whitelist` | Whitelist an investor |
| `POST` | `/api/assets/:id/mint` | Mint tokens to an address |
| `POST` | `/api/assets/:id/freeze` | Freeze an address |

### Investors

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/investors` | List all investors |

### Health

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/healthz` | Health check |

## Project Structure

```
backend/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── index.ts               # Express app entry point
│   ├── routes/
│   │   ├── assets.ts          # Asset CRUD + compliance actions
│   │   └── investors.ts       # Investor listing
│   ├── services/
│   │   └── whitelist.ts       # Whitelist + Soroban tx building
│   └── middleware/
│       ├── cors.ts            # CORS configuration
│       └── errorHandler.ts    # Global error handler
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload (tsx watch) |
| `npm run build` | Compile TypeScript to dist/ |
| `npm start` | Run compiled production server |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:studio` | Open Prisma Studio |

## Dependencies

- **Express** 4 — HTTP framework
- **Prisma** 5 — Type-safe ORM
- **@stellar/stellar-sdk** 12 — Stellar/Soroban SDK
- **Zod** 3 — Schema validation
- **tsx** 4 — TypeScript execution engine

## Contributing

See the main [StellarRWA Contributing Guide](../README.md#contributing).

## License

MIT
