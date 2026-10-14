# Coast Airbrush Europe

> **The Official European Hub for Custom Automotive Paint, Airbrush Systems, Kroma Edge & Flake King**

## Overview
Coast Airbrush Europe is the dedicated European e-commerce storefront, mixing engine, CRM platform, and technical hub for custom automotive painters, airbrush artists, and motorcycle builders across Europe and the UK.

### Key Features
- **Interactive Paint Mixing Engine**: Real-time volume, reduction ratio, and multi-stage formula calculator.
- **Kroma Edge & Master Series Catalog**: Complete technical specs, safety compliance (ADR / VOC), and dynamic pricing.
- **Shopify & E-Commerce Integration**: Multi-currency checkout (EUR, GBP, USD), localized tax/duty calculation, and live cart sync.
- **AI Specialist Agent Suite**:
  - **Agent A (Master Painter)**: Technical sales and application advice.
  - **Agent B (Order Concierge)**: Autonomous order tracking and logistics updates.
  - **Agent C (Kustom Marketer)**: Social media and community growth automation.
  - **Agent D (Stock Guru)**: Lean inventory forecasting across UK & Netherlands bonded warehouses.

## Architecture: Two-Version Unified Standard
Coast Airbrush Europe follows a strict **Two-Version Architecture** eliminating split-brain divergence:
1. **Version 1 (Local Development)**: Native Shopify theme development powered by Shopify CLI (`coast-airbrush-eu-shopify-theme/`).
2. **Version 2 (Live Production)**: Published Shopify Online Store 2.0 theme on `coastairbrush.eu` & `coastairbrush.co.uk`.

*See [Two-Version Development Workflow](docs/two_version_development_workflow.md) for full operational details.*

## Developer Commands
```bash
# Local development against live Shopify store data
npm run shopify:dev

# Pull remote customizations from Shopify Theme Editor
npm run shopify:pull

# Push local changes to live Shopify theme
npm run shopify:push

# Package full theme zip and media zip
npm run shopify:package

# Run complete regression test suite
npm test
```

## Project Structure
```
├── coast-airbrush-eu-shopify-theme/  # PRIMARY SINGLE SOURCE OF TRUTH (Shopify OS 2.0 Theme)
│   ├── assets/                       # CSS, bundled JS, brand logos, icons
│   ├── config/                       # settings_schema.json & settings_data.json
│   ├── layout/                       # theme.liquid & password.liquid
│   ├── sections/                     # Modular OS 2.0 Liquid sections & customizer blocks
│   ├── snippets/                     # Anti-monolith modular components (e.g. Flake TDS)
│   └── templates/                    # OS 2.0 JSON templates (index.json, product.json, etc.)
├── bom-engine/                       # Companion MRP / chemical batch costing & margin tool
├── freight-bridge/                   # Companion ADR UN1263 hazardous logistics calculator
├── data/                             # Master taxonomy, PIM catalogs & CSV imports
├── docs/                             # Architecture standards & operational playbooks
└── scripts/                          # Theme packaging & catalog sync automation
```
