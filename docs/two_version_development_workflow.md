# Coast Airbrush Europe: Two-Version Unified Development Workflow
## Official Architecture Standard: Local Development & Live Shopify Production

> [!IMPORTANT]
> **Consolidation Mandate (ADR-004)**  
> The previous 3-tier divergence (**Local static prototype** $\rightarrow$ **Vercel standalone web app** $\rightarrow$ **Shopify theme package**) is officially consolidated into a strict **Two-Version Architecture**:
> 1. **Version 1 (Local Development)**: Native Shopify theme development powered by Shopify CLI (`coast-airbrush-eu-shopify-theme/`).
> 2. **Version 2 (Live Production)**: Published Shopify Online Store 2.0 theme on `coastairbrush.eu` & `coastairbrush.co.uk`.
> 
> **Core Rule**: Every feature, calculator, modal, or catalog improvement developed locally must operate 100% within the Shopify framework and deploy directly to the live Shopify store without translation layers.

---

## 1. Architectural Architecture Diagram

```mermaid
flowchart LR
    subgraph LocalEnv["Version 1: Local Development"]
        LocalFiles["coast-airbrush-eu-shopify-theme/\n• layout/theme.liquid\n• sections/*.liquid\n• templates/*.json\n• assets/ (CSS, JS, Logos)\n• snippets/*.liquid"]
        ShopifyCLI["Shopify CLI Engine\n('npm run shopify:dev')"]
        LocalBrowser["Local Browser Preview\n(http://127.0.0.1:9292)"]
        
        LocalFiles <--> ShopifyCLI
        ShopifyCLI <--> LocalBrowser
    end

    subgraph ShopifyCloud["Shopify Cloud Infrastructure"]
        LiveStore["Version 2: Live Production Store\n(coastairbrush.eu / coastairbrush.co.uk)"]
        ThemeCustomizer["Shopify Admin Theme Editor\n(Visual WYSIWYG & Block Reordering)"]
        ShopifyDB[("Shopify Core Engine\n• Live Products & Numeric Variant IDs\n• Live Stock (UK & NL Hubs)\n• Multi-Currency (GBP / EUR)\n• 11 TDS Metafields ('specs.*')")]
        
        LiveStore <--> ThemeCustomizer
        LiveStore <--> ShopifyDB
    end

    subgraph InternalOps["Companion Internal Operational Tools"]
        BOM["BOM Engine (Port 3016)\n• Raw Batch Formulations\n• Gross Margin Guardrails (50-68%)"]
        Freight["Freight Bridge (Port 3015)\n• ADR UN1263 Hazmat Logistics\n• Automated BOL & LQ Checks"]
    end

    ShopifyCLI <-->|Live Stream Products & Metafields| ShopifyDB
    LocalFiles -->|'npm run shopify:push' or GitHub Sync| LiveStore
    ThemeCustomizer -->|'npm run shopify:pull'| LocalFiles
    BOM -.->|Cost Per Item Sync| ShopifyDB
    Freight -.->|CarrierService Rate Quotes| ShopifyDB
```

---

## 2. Why the 3-Version Setup Was Retired

| Dimension | Previous 3-Version Dilemma | Consolidated 2-Version Reality |
| :--- | :--- | :--- |
| **Storefront Codebase** | Split between root HTML files (`index.html`, `product.html`) and theme Liquid templates. | **Single Source of Truth**: All storefront code lives inside `coast-airbrush-eu-shopify-theme/`. |
| **Catalog Data** | Mock static JSON files (`full_ecom_catalog.js`, `kroma_edge.js`) frequently drifted from real stock. | **Live Shopify API & Metafields**: Data is always authentic, live, and in sync with real inventory. |
| **Compilation Overhead** | Python regex script (`rebuild_shopify_theme.py`) was required to translate HTML into Liquid. | **Direct Native Liquid & JS**: Write Liquid, edit Liquid, preview Liquid. Zero translation drift. |
| **Routing & Gates** | 200+ lines in `vercel.json` and complex cookie logic to hide incomplete mockups. | **Native Shopify Password Gate**: Uses Shopify's native `password.liquid` for pre-launch subscriber capture. |

---

## 3. Developer Commands & Workflow

All routine tasks are now standardized in `package.json`:

### 3.1 Local Development (`Version 1`)
To start developing locally against live Shopify data with instant hot reload:
```bash
# Start local Shopify CLI development server
npm run shopify:dev
```
* Shopify CLI connects to your development store, proxies live products, customers, and collections, and opens a hot-reloading browser preview at `http://127.0.0.1:9292`.

### 3.2 Synchronizing Admin Customizations
When changes are made in the Shopify Theme Customizer (e.g. merchant edits hero slides, rearranges sections, or tweaks settings):
```bash
# Pull remote Shopify theme settings into local templates/*.json and config/settings_data.json
npm run shopify:pull
```

### 3.3 Deploying to Live Production (`Version 2`)
When local changes are verified and ready for production:
```bash
# Push theme code directly to Shopify
npm run shopify:push

# OR package standard zip for manual upload in Shopify Admin (Online Store -> Themes -> Add Theme)
npm run shopify:package
```

---

## 4. The Role of Companion Operational Tools

The **BOM Engine** and **Freight Bridge** are internal operational utilities, **not** competing customer storefronts:

1. **Manufacturing BOM & MRP System** (`bom-engine/`):
   * Runs locally or in a private container (`npm run bom:dev` on port 3016).
   * Calculates chemical formula batch costs, packaging margins, and enforces the 50.65%–68.99% margin floor.
   * Outputs clean cost data directly into Shopify catalog CSVs (`data/shopify_retail_import_ready.csv`).
2. **Freight Carrier Bridge** (`freight-bridge/`):
   * Runs as a specialized hazardous logistics engine (`npm run freight:dev` on port 3015).
   * Validates ADR UN1263 Class 3 flammable liquids (solvents, reducers, thinners) for courier limited quantity (LQ) exemptions.
   * Serves as a standard Shopify `CarrierService` webhook endpoint when live checkout carrier rate calculation is required.

---

## 5. Golden Rules for Future Development

1. **Shopify-First UI Components**: Never build a standalone HTML page for customer-facing features. Build modular Liquid sections (`sections/*.liquid`) with configurable `{% schema %}` JSON blocks.
2. **Shopify Product Metafields (`specs.*`)**: All technical specifications (mix ratio, pot life, nozzle size, flash-off time) must be defined and managed through Shopify Product Metafields, which automatically hydrate into the product page.
3. **Cart & Checkout Integrity**: All purchasing actions must interact directly with Shopify's native Cart API (`/cart/add.js`, `/cart/change.js`) to ensure instant compatibility with multi-currency (GBP/EUR), VAT calculation, and 100% upfront payment policies.
