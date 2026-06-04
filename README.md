<div align="center">
  <br />
  <h1>StellarFXR</h1>
  <p><strong>Next-Generation Cross-Border Exchange Platform on Stellar</strong></p>
  <br />
</div>

---

## Overview

**StellarFXR** is a full-stack, cross-currency exchange platform built on the **Stellar network**. It bridges traditional finance with blockchain technology, enabling seamless conversions between fiat currencies (NGN, USD, EUR, GBP) and cryptocurrencies (BTC, ETH, stablecoins). The platform is structured as a monorepo containing three primary workspaces:

| Workspace | Tech | Description |
|-----------|------|-------------|
| `apps/web` | Next.js 16, React 19, Tailwind CSS 4 | Web application — dashboard, authentication, and user-facing exchange interface |
| `apps/api` | NestJS 11, TypeScript | REST API — backend services, proxied exchange rate feeds, and business logic |
| `packages/contracts` | Rust, Soroban SDK | Smart contracts — on-chain exchange and settlement logic for the Stellar network |

---

## Repository Structure

```
stellarfxr/
├── apps/
│   ├── web/                     # Next.js frontend application
│   │   ├── app/                 # App router pages and layouts
│   │   ├── components/          # Shared UI components
│   │   ├── hooks/               # React hooks
│   │   ├── lib/                 # Utilities and API client
│   │   ├── public/              # Static assets
│   │   └── types/               # TypeScript type definitions
│   │
│   └── api/                     # NestJS API server
│       └── src/                 # Application source code
│
├── packages/
│   └── contracts/               # Soroban smart contracts (Rust)
│       └── src/                 # Contract source code
│
├── .github/workflows/           # CI/CD pipeline
├── package.json                 # Root workspace configuration
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **Rust** (latest stable) — for contract development
- A modern Web3-compatible browser (Chrome, Firefox, Brave)

### Installation

```bash
# Clone the repository
git clone https://github.com/StellarFXR/StellarFXR.git
cd StellarFXR

# Install all workspace dependencies
npm install
```

### Environment Configuration

Each workspace has its own environment template:

```bash
# Web app
cp apps/web/.env.example apps/web/.env

# API
cp apps/api/.env.example apps/api/.env
```

Edit the `.env` files with your specific configuration values.

---

## Development

### Web Application

Start the Next.js development server:

```bash
npm run web:dev
```

The application runs at [http://localhost:3000](http://localhost:3000).

### API Server

Start the NestJS API in watch mode:

```bash
npm run api:dev
```

The API runs at [http://localhost:4000](http://localhost:4000).

### Smart Contracts

Build and test the Rust contracts:

```bash
cd packages/contracts
cargo build
cargo test
```

### Run Both Simultaneously

```bash
# Terminal 1 — API
npm run api:dev

# Terminal 2 — Web
npm run web:dev
```

---

## Available Commands

All commands can be run from the repository root:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the web app in development mode |
| `npm run build` | Build the web app for production |
| `npm run web:dev` | Start the web app dev server |
| `npm run web:build` | Build the web app |
| `npm run api:dev` | Start the API in watch mode |
| `npm run api:build` | Compile the API |
| `npm run api:start` | Run the compiled API in production mode |
| `cargo build` (in `packages/contracts`) | Build smart contracts |
| `cargo test` (in `packages/contracts`) | Run contract tests |

---

## Technology Stack

### Frontend
- **Framework:** Next.js 16 with App Router
- **UI Library:** React 19
- **Styling:** Tailwind CSS 4, Radix UI primitives
- **State Management:** Zustand
- **Charts:** Recharts

### Backend
- **Framework:** NestJS 11
- **Language:** TypeScript
- **Configuration:** Environment variables via `@nestjs/config`

### Smart Contracts
- **Blockchain:** Stellar
- **Smart Contract Platform:** Soroban
- **Language:** Rust (edition 2021)
- **SDK:** soroban-sdk 21

### DevOps
- **Package Manager:** npm workspaces
- **CI/CD:** GitHub Actions

---

## Security

StellarFXR prioritizes the security of user funds and data:

- All transactions are verified and recorded on the Stellar blockchain
- Smart contracts undergo rigorous testing and auditing
- Secure token-based authentication for API access
- Rate-limited API endpoints with proper input validation
- Regular dependency audits and security assessments

---

## Contributing

We welcome contributions from the community. Please see our [Contributing Guidelines](apps/web/Contribution.md) before submitting pull requests.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License.

---

<div align="center">
  <strong>StellarFXR</strong> — Bridging Traditional Finance and DeFi for a Borderless Financial Future
</div>
