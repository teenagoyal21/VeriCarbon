# 🌱 VeriCarbon

> **Satellite · AI · Blockchain powered Carbon Credit Verification for Bharat**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![Polygon](https://img.shields.io/badge/Blockchain-Polygon-8247e5?logo=polygon)](https://polygon.technology/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## Overview

VeriCarbon is an automated, end-to-end **carbon credit verification and tokenisation platform** built for India's voluntary carbon market. The global carbon credit ecosystem is plagued by greenwashing, double-counting, and high-cost manual audits that exclude 100M+ smallholder farmers from ever participating.

VeriCarbon solves this by combining three layers of trust:

| Layer | Technology | Purpose |
|---|---|---|
|  Earth Observation | ISRO Bhuvan API + ESA Sentinel-2 | Satellite-driven land cover & vegetation analysis |
|  Artificial Intelligence | CNN + Random Forest (Python/TensorFlow) | NDVI scoring, CO₂ sequestration quantification |
|  Blockchain | Polygon Network + Solidity + IPFS | Tamper-proof credit minting, immutable audit trail |

Every carbon credit issued through VeriCarbon is backed by **real satellite evidence**, verified by an AI model, and minted as an **ERC-1155 NFT** on the Polygon blockchain - making it fully traceable from issuance to retirement.

> 🏆 Submitted as an Idea Proposal for **Bharat Academix CodeQuest Hackathon 2026**
> **Team TerraLedger** - Teena Goyal

---

## The Problem

India's voluntary carbon market faces four critical failures:

- **Greenwashing Epidemic** — Corporations purchase unverified credits that do not represent real carbon sequestration, undermining national climate commitments under the Paris Agreement.
- **Manual & Costly Audits** — Traditional third-party Measurement, Reporting & Verification (MRV) costs ₹2–5 lakh per audit and takes 6–18 months, making it entirely inaccessible to small landowners.
- **Double-Counting Crisis** — Absence of a tamper-proof ledger allows the same carbon offset to be fraudulently claimed by multiple parties simultaneously.
- **Smallholder Exclusion** — Over 100 million Indian farmers and forest guardians are locked out of carbon markets due to high entry barriers and complex certification processes.

---

## Solution: VeriCarbon Pipeline

```
🛰️  Satellite Imagery          🤖  AI / ML Engine           🔗  Blockchain Layer
 ──────────────────             ──────────────────            ─────────────────
 ISRO Bhuvan API          →     NDVI Analysis          →     Smart Contract
 ESA Sentinel-2                 CNN Land Cover                ERC-1155 Minting
 GPS / Field Sensors            CO₂ Quantification            IPFS Proof Storage
                                                              Buyer Marketplace
                                       ↑
                          🔄 Auto Re-Verification every 90 days
```

The pipeline is **fully automated** — no human auditor required. Once a GPS boundary is submitted, VeriCarbon fetches satellite imagery, runs the AI model, calculates a CO₂ sequestration score, and mints a verified credit NFT if the score meets the threshold. The same land parcel is re-scanned every 90 days to ensure credit integrity post-issuance.

---

## Frontend Application

This repository contains the **Next.js frontend dashboard** for VeriCarbon. It provides the stakeholder-facing web interface through which project developers, corporate buyers, and auditors interact with the platform.

### Pages & Features

| Route | Feature |
|---|---|
| `/` | Landing page — hero, how-it-works, features, live preview |
| `/dashboard` | Overview — project stats, recent verifications, quick actions |
| `/dashboard/submit` | Submit a new carbon project for verification |
| `/dashboard/scores` | Feasibility scores — satellite %, document %, context %, composite score |
| `/dashboard/documents` | Document risk analysis — MRV methodology upload & AI review |
| `/dashboard/impact` | Impact metrics — total CO₂ offset verified, farmers onboarded, biodiversity indicators |
| `/dashboard/settings` | Profile, notification, API key, and security settings |

### Scoring System

Each project is evaluated across three AI-driven dimensions:

```
Satellite Score (%)  →  NDVI vegetation match, land-cover change detection
Document Score  (%)  →  MRV methodology completeness, regulatory compliance
Context Score   (%)  →  Baseline alignment, regional emission factors, additionality
                         ─────────────────────────────────────
Composite Score /10  →  Weighted aggregate — threshold ≥ 6.5 for credit issuance
```

---

## Technology Stack

### Frontend (This Repo)
- **Framework:** Next.js 16.2 (App Router) + React 19
- **Language:** TypeScript 5.7
- **Styling:** Tailwind CSS 4.2
- **UI Components:** shadcn/ui + Radix UI primitives
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React

### AI / ML Layer *(backend — to be integrated)*
- **Satellite Data:** ISRO Bhuvan API (free Indian geo-spatial data) + ESA Sentinel-2 (10m resolution)
- **Vegetation Index:** NDVI (Normalized Difference Vegetation Index) pipeline
- **Land Cover Model:** Convolutional Neural Network (CNN) — ResNet-50 fine-tuned on land-use datasets
- **Sequestration Model:** Random Forest Regressor for CO₂ estimation
- **Libraries:** Python · TensorFlow · scikit-learn · OpenCV · GeoPandas · Rasterio

### Blockchain Layer *(to be integrated)*
- **Network:** Polygon (low gas fees, EVM-compatible)
- **Smart Contracts:** Solidity — ERC-1155 Carbon Credit NFT standard
- **Decentralised Storage:** IPFS — tamper-proof storage for satellite proof archives
- **Web3 Integration:** Web3.js + MetaMask wallet connectivity
- **Backend API:** FastAPI (Python) RESTful microservices

---

## Project Structure

```
VeriCarbon/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout
│   └── dashboard/
│       ├── layout.tsx              # Dashboard shell with sidebar
│       ├── page.tsx                # Overview / stats
│       ├── submit/page.tsx         # Project submission form
│       ├── scores/page.tsx         # Feasibility score table
│       ├── documents/page.tsx      # Document risk analysis
│       ├── impact/page.tsx         # Impact metrics
│       └── settings/page.tsx       # User settings
├── components/
│   ├── landing/                    # Landing page sections
│   │   ├── hero.tsx
│   │   ├── features.tsx
│   │   ├── how-it-works.tsx
│   │   ├── live-preview.tsx
│   │   ├── pricing.tsx
│   │   ├── target-users.tsx
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── dashboard/
│   │   └── sidebar.tsx             # Dashboard navigation
│   ├── theme-provider.tsx
│   └── ui/                         # shadcn/ui component library
├── hooks/                          # Custom React hooks
├── lib/                            # Utility functions
├── styles/                         # Global CSS
├── public/                         # Static assets
├── package.json
├── tsconfig.json
└── next.config.mjs
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18.x
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/VeriCarbon.git
cd VeriCarbon

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev      # Start development server (hot reload)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Project Roadmap

### Phase 1 — Data Pipeline & AI Model
- [ ] Connect ISRO Bhuvan & ESA Sentinel-2 APIs
- [ ] Implement NDVI vegetation index pipeline
- [ ] Train CNN for land cover classification
- [ ] Build CO₂ sequestration regression model
- [ ] Integrate AI scores into the dashboard (replace mock data)

### Phase 2 — Blockchain & Smart Contracts
- [ ] Deploy ERC-1155 smart contracts on Polygon Testnet
- [ ] Integrate IPFS for decentralised proof storage
- [ ] Build credit minting and transfer logic in Solidity
- [ ] Implement 90-day automated re-verification trigger
- [ ] Connect FastAPI backend to the Next.js frontend

### Phase 3 — Live Demo & Scale
- [ ] End-to-end demo: GPS input → Satellite scan → AI score → NFT mint
- [ ] Web3.js wallet integration for buyers and sellers
- [ ] Onboard pilot farmers from Indian agricultural regions
- [ ] Expand to comply with MoEFCC and Article 6 (Paris Agreement) standards

---

## Expected Impact

| Metric | Target |
|---|---|
| Smallholder farmers enabled to access carbon markets | 100M+ |
| Reduction in verification cost vs traditional MRV audits | ~95% |
| Cost of satellite data (ISRO Bhuvan API) | ₹0 (free public API) |
| Automated re-verification cycle | Every 90 days |
| Verification accuracy (AI vs traditional) | 93%+ (based on ResNet-50 benchmark) |

---

## Themes Addressed

- 🌿 **Sustainability & Climate Tech** — Enabling scientifically grounded voluntary carbon markets
- 🔗 **Blockchain** — Tamper-proof, transparent credit issuance and retirement
- 🌾 **Agriculture & Rural Development** — Onboarding smallholder farmers to green finance
- 🏙️ **Smart Cities** — Urban corporate buyers accessing verified offset infrastructure

---

## Team

| Name | Role |
|---|---|
| **Teena Goyal** | Innovator · Developer · Solo Participant |

**Team Name:** TerraLedger *(Terra = Earth · Ledger = Blockchain record)*
**Hackathon:** Bharat Academix CodeQuest 2026 — Round 1: Idea Submission

---

## Acknowledgements

- [ISRO Bhuvan](https://bhuvan.nrsc.gov.in/) — Free Indian geo-spatial satellite data
- [ESA Copernicus / Sentinel-2](https://sentinel.esa.int/web/sentinel/missions/sentinel-2) — Open multi-spectral satellite imagery
- [Polygon Network](https://polygon.technology/) — Low-cost EVM-compatible blockchain
- [IPFS](https://ipfs.tech/) — Decentralised storage protocol
- [shadcn/ui](https://ui.shadcn.com/) — Frontend component library

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<p align="center">
  <strong>Innovate. Verify. Sustain.</strong><br/>
  VeriCarbon — Built for Bharat, designed for the world 🌍
</p>