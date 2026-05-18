<div align="center">
  <br/>
  <img src="https://via.placeholder.com/120x120/3E8EDE/FFFFFF?text=RWA" alt="StellarRWA Logo" width="120" height="120"/>
  <br/>
  <h1>StellarRWA</h1>
  <p>
    <strong>Open-source, composable toolkit for issuing, managing, and trading compliant real-world assets on Stellar</strong>
  </p>
  <p>
    <a href="#-architecture">Architecture</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-repositories">Repositories</a> •
    <a href="#-contributing">Contributing</a> •
    <a href="#-license">License</a>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Stellar-Soroban-7C3AED?style=flat-square" alt="Soroban"/>
    <img src="https://img.shields.io/badge/RWA-Compliant-22C55E?style=flat-square" alt="Compliant"/>
    <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License"/>
    <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square" alt="PRs Welcome"/>
  </p>
  <br/>
</div>

---

StellarRWA is a **public good for the Stellar ecosystem** — a complete, open-source solution for tokenizing real-world assets (RWAs) with built-in compliance, lifecycle management, and DeFi integration.

## ✨ Features

| Feature | Description |
|---|---|
| **Asset Tokenization** | Mint, burn, and manage compliant RWA tokens on Stellar |
| **KYC/AML Compliance** | Whitelist/blacklist investors with jurisdiction tracking |
| **Transfer Restrictions** | Freeze addresses, enforce jurisdictional rules |
| **DeFi Integration** | Use RWA tokens as collateral in Blend lending pools |
| **Issuer Dashboard** | Full-featured Next.js UI for asset & investor management |
| **REST API** | Express server with Prisma ORM and Soroban tx building |

---

## 🏗 Architecture

```mermaid
graph TB
    subgraph Frontend["Frontend (Next.js :3000)"]
        D[Issuer Dashboard]
    end

    subgraph Backend["Backend (Express :3001)"]
        API[REST API]
        PR[Prisma ORM]
        SB[Soroban Tx Builder]
    end

    subgraph Database["PostgreSQL"]
        DB[Assets + Investors]
    end

    subgraph Blockchain["Stellar Network"]
        COMP[Compliance Contract]
        LIFE[Lifecycle Contract]
        BLEND[Blend Protocol]
    end

    D -->|HTTP| API
    API --> PR
    PR --> DB
    API --> SB
    SB -->|RPC| COMP
    SB -->|RPC| LIFE
    LIFE -->|gated by| COMP
    LIFE --> BLEND
```

### Data Flow

```mermaid
sequenceDiagram
    participant I as Issuer
    participant D as Dashboard
    participant API as Backend API
    participant DB as Database
    participant SC as Soroban Contract

    I->>D: Click "Whitelist Investor"
    D->>API: POST /api/assets/:id/whitelist
    API->>DB: Store investor record
    API->>SC: Build & submit compliance.add_to_whitelist()
    SC-->>API: Transaction confirmed
    API-->>D: Success response
    D-->>I: Investor whitelisted
```

## 📦 Repositories

| Repo | Stack | Purpose |
|---|---|---|
| [frontend](./frontend) | Next.js · TypeScript · Radix UI · Tailwind | Issuer dashboard |
| [backend](./backend) | Node.js · Express · Prisma · PostgreSQL | API + Horizon tx signing |
| [contracts](./contracts) | Rust · Soroban SDK | Compliance + lifecycle + Blend |
| [docs](./docs) | Astro · Starlight | Protocol documentation |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Rust + Soroban CLI (for contracts)
- Freighter wallet (browser extension)

### 1. Clone & Install

```bash
git clone https://github.com/ayomidearegbeshola29-dev/stellarrwa.git
cd stellarrwa

# Install all dependencies
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

### 2. Set up the Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your database URL and Stellar keys
npx prisma db push
npm run dev    # starts on :3001
```

### 3. Set up the Frontend

```bash
cd frontend
cp .env.example .env.local
npm run dev    # starts on :3000
```

### 4. Open the Dashboard

Navigate to [http://localhost:3000](http://localhost:3000) and connect your Freighter wallet.

---

## 🔌 Cross-Repo Connections

A single whitelist action flows through all repos:

1. **Frontend** calls `POST /api/assets/:id/whitelist`
2. **Backend** validates input, stores investor in Prisma, builds a Soroban invocation
3. **Contracts/Compliance** stores the investor status on-chain
4. **Docs** documents the API, contract interface, and audit requirements

```mermaid
flowchart LR
    A[Frontend] -->|HTTP| B[Backend API]
    B -->|Prisma| C[(PostgreSQL)]
    B -->|Soroban RPC| D[Compliance Contract]
    B -->|Soroban RPC| E[Lifecycle Contract]
    D -->|gates| E
    E -->|collateral| F[Blend Protocol]
```

---

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. **Browse Issues** — Check open issues tagged `good-first-issue` or `help-wanted`
2. **Fork & Branch** — Fork the repo, create a feature branch
3. **Develop** — Make your changes with clear commits
4. **Test** — Ensure existing tests pass
5. **PR** — Open a pull request with a clear description of your changes

### Development Workflow

```mermaid
flowchart TD
    A[Fork Repository] --> B[Create Feature Branch]
    B --> C[Make Changes]
    C --> D[Run Tests]
    D --> E{Pass?}
    E -->|Yes| F[Open Pull Request]
    E -->|No| C
    F --> G[Code Review]
    G --> H{Approved?}
    H -->|Yes| I[Merge to Main]
    H -->|No| C
```

### Code of Conduct

Please read our [Code of Conduct](.github/CODE_OF_CONDUCT.md) before contributing.

---

## 📄 License

This project is **MIT** licensed — build freely, give back to the ecosystem.

```
MIT License

Copyright (c) 2026 StellarRWA

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software...
```

---

<div align="center">
  <sub>Built with ❤️ for the Stellar ecosystem</sub>
  <br/>
  <sub>
    <a href="https://github.com/ayomidearegbeshola29-dev">@ayomidearegbeshola29-dev</a>
  </sub>
</div>
