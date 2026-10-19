# Coast Airbrush Europe: Master Shopify Store Launch Readiness Checklist
## "Dotting the I's and Crossing the T's" — Comprehensive Go-Live Audit Protocol

> **Store Targets:** `coastairbrush.eu` (EU Hub) & `coastairbrush.co.uk` (UK Hub)  
> **Theme Package:** `coast-airbrush-eu-shopify-theme.zip` (Shopify OS 2.0 Native)  
> **Media Package:** `coast-shopify-media-files.zip`  
> **Design Aesthetic:** Mechanical Brutalism "Chrome & Kustom"  
> **Founder Cash Policy Mandate:** **100% Upfront Payment Prior to Shipment** (Zero Net Terms)

---

## Executive Pre-Flight Dashboard

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        COAST AIRBRUSH EUROPE LAUNCH GATES                              │
├──────────────────────────────┬─────────────────────────────┬───────────────────────────┤
│ 1. Theme & Design Integrity  │ 4. Hazardous (ADR UN1263)   │ 7. Legal & Safety (SDS)   │
│ 2. Catalog & 11 TDS Specs    │ 5. Upfront Cash & Gateways  │ 8. Customer Comms & Email │
│ 3. Post-Brexit VAT & Customs │ 6. B2B Wholesale (£500 MOV) │ 9. Go-Live Cutover Day    │
└──────────────────────────────┴─────────────────────────────┴───────────────────────────┘
```

---

## 1. Theme, Design & Visual Styling Integrity

- [ ] **Theme Zip Upload & Activation**
  - Upload `coast-airbrush-eu-shopify-theme.zip` under **Online Store → Themes → Add Theme → Upload zip**.
  - Ensure the theme is set as the active/published theme or properly configured in a preview environment for final testing.
- [ ] **Media Assets Extraction & Upload**
  - Extract `coast-shopify-media-files.zip`.
  - In Shopify Admin, navigate to **Content → Files** and upload all brand logos, product photography, hero slides, and technical diagram assets.
  - Verify all image URLs match correctly with no 404 broken images.
- [ ] **Global Design Tokens Verification (Theme Settings ⚙️)**
  - Chassis Background: `#0b0b0d` (Deep Industrial Black)
  - Surface Containers: `#131315`
  - Industrial Borders: `#242429`
  - Primary Accent: `#dc2626` (Racing Red)
  - Primary Text: `#ffffff` / Secondary Text: `#9ca3af`
  - Typography: Rajdhani / Space Grotesk / Chivo Mono monospace font stacks rendering correctly across all pages.
- [ ] **Brand Identity & Header Assets**
  - White Logo (`coast_logo_white.png`) rendered in main header and dark footer.
  - Red Logo (`coast_logo_red.png`) rendered on promotional callout banners and badges.
  - Black Logo (`coast_logo_black.png`) verified for printable proforma invoices and packaging slips.
  - High-resolution SVG / 32x32px Favicon active in browser tab.
- [ ] **Modular Homepage Sections (Theme Editor)**
  - **Announcement Bar:** Dispatch Speed Badge (`⚡ 24/48H RAPID DISPATCH (UK & EU)`) and VAT toggle active.
  - **Header:** Navigation dropdowns, currency selector (GBP / EUR), and VIP / B2B Trade Portal quick links working.
  - **Hero Carousel:** 6 production slides configured with correct pre-titles, headlines, CTAs, and links.
  - **Storefront Catalog Grid:** 4-column responsive grid operating with smooth hover states and stock badges.
  - **Digital Mixing Calculator:** Interactive ratio calculator (surface area, volume, reducer ratios) functional and calculating correctly.
  - **B2B Trade Portal Banner:** Minimum Order Value (£500 / €550) terms clearly displayed.
  - **Footer:** Warehouse addresses (UK & Netherlands), ADR UN1263 compliance notices, and copyright updated.
- [ ] **Zero-Product Suppression Rule (Enforced)**
  - Verify that categories with **0 in-stock products** (e.g., unstocked primers, solvent basecoats, airbrushes, striping brushes) remain **completely hidden** from public storefront filters.
  - Verify that brands with **0 in-stock products** (e.g., Iwata, Atawi, Ace of Shades, LumiLor, Clean Armor) do **not** appear in brand showcase grids until inventory is checked in.
  - Confirm active brands render with authentic logos: Kroma Edge, Flake King, VsionAir.
- [ ] **Cross-Device & Mobile Responsiveness**
  - Test on iOS Safari (iPhone 14/15/16).
  - Test on Android Chrome (Samsung Galaxy/Pixel).
  - Test on Desktop Chrome, Firefox, Safari, and Edge at 1920x1080 and 1440x900.
  - Confirm mobile slide drawer menu, category pills scroll, and buy box buttons operate smoothly with touch targets ≥ 48px.

---

## 2. Product Catalog, Variants & Technical Specifications (TDS)

- [ ] **Master Catalog Synchronization**
  - Execute PIM catalog sync (`SHOPIFY_ADMIN_TOKEN=xxx SHOPIFY_STORE_DOMAIN=xxx node scripts/shopify_pim_sync.js --sync`) or import `data/shopify_retail_import_ready.csv`.
  - Confirm all active SKUs across Kroma Edge, Flake King, and VsionAir are populated with titles, descriptions, and categories.
- [ ] **Variant Packs & Pricing Matrix**
  - Verify variant selectors dynamically update pricing, SKU codes, and barcodes (e.g., Flake King 100g Jar vs 30g Jar; Kroma Edge 500ml Kit vs 1L Kit; VsionAir modular arms & jigs).
  - Check Compare-at prices to ensure launch offers or retail reference values display accurately.
  - Confirm "Cost per item" is populated in Shopify Admin for internal gross margin tracking.
- [ ] **11 Technical Data Sheet (TDS) Metafield Definitions (`specs.*`)**
  Ensure all 11 product metafield definitions exist in **Settings → Custom Data → Products**:
  1. `specs.mix_ratio` (Single line text — e.g., `5:5:2:2`)
  2. `specs.pot_life` (Single line text — e.g., `4 Hours @ 20°C`)
  3. `specs.flash_off_time` (Single line text — e.g., `10 - 15 Minutes`)
  4. `specs.cure_time` (Single line text — e.g., `24h Air Cure / 30m @ 60°C Force Cure`)
  5. `specs.coverage` (Single line text — e.g., `12 - 15 m² per Kit`)
  6. `specs.film_thickness` (Single line text — e.g., `15 - 20 µm DFT`)
  7. `specs.recommended_psi` (Single line text — e.g., `18 - 22 PSI`)
  8. `specs.recommended_nozzle` (Single line text — e.g., `0.2mm - 0.5mm`)
  9. `specs.voc_compliance` (Single line text — e.g., `REACH Compliant / EU VOC Standard`)
  10. `specs.substrate_material` (Single line text — e.g., `Thermoset PET Film / Metal`)
  11. `specs.particle_size` (Single line text — e.g., `0.008" (200 Micron) Hex`)
- [ ] **PDP "Bench Specifications" Rendering Verification**
  - Open a chemical product page (e.g., Kroma Edge Mirror Chrome).
  - Verify that the **Bench Specifications** section displays the mechanical cards with icons, correct lab metrics, and industrial styling.
  - Verify fallback behavior: Products without custom specs fallback cleanly without layout breakage.
- [ ] **Inventory & Stock Tracking**
  - Set inventory tracking to **"Track quantity"** for all products.
  - Assign stock levels to the appropriate physical location (UK Warehouse Hub vs Netherlands Bonded Hub).
  - Confirm **"Continue selling when out of stock"** is disabled unless explicit pre-order terms are enabled for a designated batch.

---

## 3. Hazardous Materials (ADR UN1263) & Shipping Architecture

- [ ] **Dangerous Goods (ADR) Separation**
  - **Hazardous Goods Profile:** Assign all solvent paints, mirror chrome bases, reducers, and chemical clears to a dedicated **Hazardous Shipping Profile**.
  - **Non-Hazardous Profile:** Assign dry metal flakes (glitter), masking tapes, vinyl films, and VsionAir metal/jig hardware to a **Standard Shipping Profile**.
- [ ] **Carrier Restrictions & Postal Service Disablement**
  - **Strict Mandate:** Verify that standard postal services (e.g., standard Royal Mail, PostNL postal services) are **disabled** for carts containing UN1263 items (Class 3 Flammable Liquids).
  - Confirm that hazardous items can **only** be fulfilled via certified ADR ground transport couriers (e.g., DPD ADR, DHL Freight Road, FedEx Hazardous).
- [ ] **Packaging & Limited Quantity (LQ) Compliance**
  - Verify warehouse packaging supplies meet ADR requirements (UN-certified outer packaging, Limited Quantity diamond labels, absorbent packing material).
  - Ensure Bill of Lading (BOL) and Dangerous Goods declarations automatically print with UN Number (`UN1263, PAINT RELATED MATERIAL, 3, PG II/III`).
- [ ] **Freight Bridge Middleware & LTL Pallet Logistics**
  - If deploying the Freight Bridge microservice (`freight-carrier-bridge`), test the Shopify `CarrierService` API callback.
  - Confirm real-time rate queries return in `< 3 seconds`.
  - Verify pallet freight threshold rules (e.g., bulk paint orders > 50kg or commercial drum orders trigger pallet freight quotes with liftgate options).
- [ ] **Shipping Zones & Clear Transit Expectations**
  - **UK Domestic:** UK Mainland (Next-Day / 24-48h), Scottish Highlands & Islands (48-72h surcharge).
  - **EU Zone 1 (Rapid Ground):** Netherlands, Belgium, Luxembourg, Germany, France (24-48h).
  - **EU Zone 2 (Standard Ground):** Austria, Italy, Spain, Portugal, Scandinavia, Eastern EU (2-4 business days).
  - **Rest of World:** Restrict chemical solvent shipments to countries with approved air hazmat freight corridors or display clear "Inquire for Special Hazmat Freight" messaging.

---

## 4. Post-Brexit Tax, Duties, Customs & HS Codes

- [ ] **Harmonized System (HS) Tariff Codes Assigned**
  Verify every product in Shopify Admin has its correct 6- to 8-digit HS Code and Country of Origin:
  - `3208.90.19` / `3208.90.91`: Solvent-based paints & chrome systems (Country of Origin: Japan)
  - `3209.10.00`: Water-based acrylic paints & bases (Country of Origin: UK / USA)
  - `8424.20.00`: Flake King spray guns, dry flake atomizers (Country of Origin: UK)
  - `3919.10.80`: Fine line vinyl masking tapes (rolls ≤ 20cm width) (Country of Origin: UK)
  - `3926.90.97`: Plastic jigs, fixtures & custom holders (Country of Origin: UK)
  - `7326.90.98`: Metal brackets, steel stands & work-holding rigs (Country of Origin: UK)
- [ ] **Preferential Origin & EPA REX Statements (Scenario 1 Direct Japan Imports)**
  - Confirm Signal Japan Registered Exporter (REX) ID is recorded on commercial invoices.
  - Verify that bulk ocean cargo clearing into Rotterdam/Felixstowe utilizes **0.0% Preferential Duty** under EU-Japan EPA / UK-Japan CEPA.
- [ ] **UK VAT & PVA (Postponed VAT Accounting)**
  - UK VAT registration number entered in **Settings → Taxes and duties → United Kingdom**.
  - Rate set to standard **20%**.
  - PVA configured with UK customs broker for deferred import VAT.
- [ ] **EU VAT & One-Stop Shop (OSS / IOSS)**
  - Netherlands or EU Member State VAT registration configured in **Settings → Taxes and duties → European Union**.
  - One-Stop Shop (OSS) scheme selected to report destination-based VAT across all 27 EU member states.
- [ ] **B2C Tax-Inclusive Pricing (Statutory Requirement)**
  - Enable **"Include tax in product prices"** in **Settings → Taxes and duties**.
  - Verify that UK and EU retail customers see all prices with VAT included on storefront PDPs and cart drawers.
- [ ] **EU B2B Reverse Charge & VIES VAT Validation**
  - Enable dynamic VAT exemption for EU cross-border B2B purchases.
  - Ensure the customer's EU VAT number is captured and validated against the European Commission VIES database prior to zero-rating VAT at checkout.

---

## 5. Payment Gateways, Multi-Currency & Founder Cash Policy

- [ ] **Strict Founder Cash Policy Mandate**
  - **Mandate:** **100% Upfront Payment Prior to Shipment.**
  - **Zero Net Terms:** Ensure Net 30, Net 60, or invoice terms are completely **disabled** across both retail and B2B wholesale portals.
  - All inventory release triggers must require order status = `PAID`.
- [ ] **Shopify Payments & Core Gateway Configuration**
  - Activate Shopify Payments.
  - Supported Cards: Visa, Mastercard, American Express, Maestro.
  - Digital Wallets: Apple Pay, Google Pay, Shop Pay enabled.
  - Fraud Analysis: Set fraud prevention filters to automatically block or flag high-risk transactions.
- [ ] **European Local Payment Methods Active**
  - **iDEAL** (Netherlands)
  - **Bancontact** (Belgium)
  - **Klarna Pay Now / Direct Debit** (Germany, Austria, Scandinavia)
  - **PayPal** (Worldwide)
- [ ] **B2B Wholesale Manual Proforma Payment Methods**
  - Add custom manual payment method: **"B2B Proforma Bank Wire / SEPA Instant"**.
  - Include precise payment instructions:
    - Beneficiary Name: Coast Airbrush Europe Ltd
    - EUR Account IBAN & BIC/SWIFT (Wise / Airwallex European Account)
    - GBP Account Number & Sort Code (Wise / Airwallex UK Account)
    - Payment Reference: Order Number (e.g., `#CAE-10042`)
    - Order Note: *"Goods will be dispatched immediately upon receipt of funds. Orders not paid within 5 business days will be cancelled."*
- [ ] **Shopify Markets & Currency Switching**
  - **Market 1 (United Kingdom):** Primary currency **GBP (£)**, default domain `coastairbrush.co.uk`.
  - **Market 2 (European Union - 27 Countries):** Primary currency **EUR (€)**, default domain `coastairbrush.eu`.
  - Test the currency switcher in the header to ensure prices convert and display without formatting bugs.

---

## 6. B2B Wholesale Portal & Dealer Verification

- [ ] **Minimum Order Value (MOV) Enforcement**
  - Verify that wholesale discount codes or B2B trade customer accounts enforce the minimum order threshold:
    - **£500.00 GBP** for UK Trade
    - **€550.00 EUR** for EU Trade
  - Test checkout attempt with cart below MOV to ensure clear validation alert displays: *"Wholesale orders require a minimum order value of £500 / €550."*
- [ ] **Trade Application Form (`dealers.html`)**
  - Test submitting a test trade application form.
  - Confirm submission is recorded in `data/trade_applications.json` or received by staff email.
  - Verify required fields: Company Name, Commercial Registration / Companies House No, VAT/EORI No, Physical Workshop Address, Spray Booth / Equipment Spec.
- [ ] **B2B Customer Tagging & Pricebooks**
  - Customer tag workflow verified: Tagging an approved dealer as `b2b_approved` grants access to trade pricing.
  - B2B price matrix verified against `data/b2b_pricebook_secure.json` and `data/coast_master_multi_tier_pricing_sheet.csv`.

---

## 7. Legal, Privacy, Safety Data Sheets & Statutory Compliance

- [ ] **GDPR & ePrivacy Compliant Cookie Banner**
  - Install and configure a Shopify-compliant consent management platform (e.g., Shopify Customer Privacy or Cookiebot/Consentmo).
  - Ensure marketing and analytics cookies (Meta Pixel, Google Analytics) are blocked until the visitor clicks "Accept".
- [ ] **Published Mandatory Legal Policies**
  - **Terms of Service:** Includes strict 100% upfront payment clause, ADR transport rules, and commercial disclaimers.
  - **Privacy Policy:** GDPR & UK GDPR compliant, specifying data controllers, storage duration, and data subject access request rights.
  - **Shipping Policy:** Outlines UK domestic, EU road freight, hazardous material dispatch timelines, and delivery terms.
  - **Refund & Returns Policy (Hazardous Goods Specifics):**
    > **CRITICAL LEGAL NOTICE:** State clearly that under hazardous materials carriage regulations, opened UN1263 solvent paint cans, reducers, and chemical products cannot be returned via standard postal services. Returns of chemical goods require pre-authorized ADR ground courier collection at customer expense.
- [ ] **Safety Data Sheets (SDS) & Technical Data Sheets (TDS)**
  - Direct download links for SDS/MSDS documents present on all chemical PDPs (Kroma Edge Chrome, Clearcoats, Flake King Binders).
  - SDS documents verified to be REACH (EC 1907/2006) and CLP (EC 1272/2008) compliant with 16 standardized sections.
- [ ] **Company Imprint in Footer (Statutory EU/UK Requirement)**
  - Registered Legal Entity Name
  - Registered Office Address
  - Company Registration Number (Companies House / Dutch KvK)
  - VAT Identification Number & EORI Number
  - Support Email (`orders@coastairbrush.eu`) & Contact Telephone

---

## 8. Customer Communications, Email Notifications & Support

- [ ] **Shopify Automated Email Notifications Customization**
  In **Settings → Notifications**, audit and test each email template to match the "Chrome & Kustom" mechanical aesthetic:
  - **Order Confirmation:** Shows order breakdown, VAT itemization, and dispatch warehouse hub.
  - **Shipping Confirmation:** Includes clickable carrier tracking number and ADR freight note.
  - **Out for Delivery & Delivered:** Tracking updates verified.
  - **Order Cancelled / Refund Notification:** Branded and informative.
  - **Customer Account Welcome / B2B Activation:** Professional invitation to activate wholesale account.
- [ ] **Customer Support Help Desk Integration**
  - Review `support.html` FAQ section (mixing advice, flash-off times, shipping inquiries).
  - Test support contact form submission and ensure tickets route to the designated team inbox.
  - Verify emergency support phone number and operating hours (Monday–Friday 08:30–17:30 CET/GMT).

---

## 9. Marketing, Analytics & Pre-Launch Sync

- [ ] **Google Analytics 4 & Google Consent Mode v2**
  - Google tag configured with Google Analytics 4 (GA4).
  - Verify Consent Mode v2 is active to prevent tracking EU visitors without explicit opt-in.
  - Test enhanced ecommerce events: `view_item`, `add_to_cart`, `begin_checkout`, `purchase`.
- [ ] **Meta (Facebook/Instagram) Pixel & Conversions API**
  - Pixel installed via official Shopify app or CAPI gateway.
  - Standard events firing: ViewContent, AddToCart, InitiateCheckout, Purchase.
- [ ] **Abandoned Checkout Recovery Automations**
  - Automated abandoned cart email sequence configured (1 hour follow-up, 24 hour follow-up).
- [ ] **Launch Subscriber Email List Integration**
  - Export `data/launch_subscribers.csv` and import into marketing platform (e.g., Klaviyo, Mailchimp).
  - Prepare "Store is Live" VIP launch campaign email.
- [ ] **Pre-Launch Holding Gate & Partner Backdoor**
  - Verify the pre-launch gate (`landing.html` / holding gate) operates properly with the partner passcode modal.
  - Prepare to disable storefront password protection upon launch.

---

## 10. Go-Live Day Cutover Protocol

### Phase 1: Pre-Cutover Final Sanity Check (T - 2 Hours)
- [ ] Run automated test suite: `npm test` (verify all theme, schema, BOM, freight bridge, and taxonomy tests pass).
- [ ] Check inventory numbers against physical warehouse bin counts in UK & Netherlands.
- [ ] Verify Wise/Airwallex bank accounts are funded and operational for payouts.

### Phase 2: Live Test Transactions (T - 1 Hour)
- [ ] **Test Transaction 1 (Retail UK GBP):**
  - Purchase 1x Flake King Jar or tape using test/live credit card.
  - Confirm GBP price, 20% UK VAT calculated, shipping rate applied.
  - Confirm order appears as `PAID` in Shopify Admin.
- [ ] **Test Transaction 2 (Retail EU EUR):**
  - Purchase 1x item using EU address (Germany or Netherlands).
  - Confirm EUR price, correct destination OSS VAT, standard ground shipping.
- [ ] **Test Transaction 3 (Hazardous Cart):**
  - Add Kroma Edge Mirror Chrome Kit to cart.
  - Confirm standard postal methods are blocked, and only ADR courier options appear.
- [ ] **Test Transaction 4 (B2B Proforma Wire):**
  - Place a test wholesale order exceeding £500 / €550 using "B2B Proforma Bank Wire".
  - Verify order is created as `PENDING PAYMENT`, email confirmation includes bank wire instructions, and inventory is allocated.
- [ ] Refund/Cancel all test transactions and verify refund notifications.

### Phase 3: Domain & DNS Cutover (T - 30 Minutes)
- [ ] Log into DNS provider (Cloudflare / Namecheap / GoDaddy).
- [ ] Point `coastairbrush.eu` to Shopify A-Record (`23.227.38.65`) and `www` CNAME (`shops.myshopify.com`).
- [ ] Point `coastairbrush.co.uk` to Shopify A-Record (`23.227.38.65`) and `www` CNAME (`shops.myshopify.com`).
- [ ] In Shopify Admin (**Settings → Domains**), verify both domains are connected and SSL Certificates show "SSL certificate active".

### Phase 4: Removing Storefront Password & Going Live (T - 0: Launch!)
- [ ] In Shopify Admin, navigate to **Online Store → Preferences**.
- [ ] Uncheck **"Restrict access to visitors with the password"** and click **Save**.
- [ ] Decommission any temporary Vercel holding page redirects or point root DNS straight to Shopify.
- [ ] Visit `coastairbrush.eu` and `coastairbrush.co.uk` on clean incognito browser windows to confirm live storefront loads.

### Phase 5: Post-Launch Monitoring (T + 1 to 48 Hours)
- [ ] Monitor real-time Shopify analytics for visitor flow, cart additions, and checkouts.
- [ ] Monitor payment gateway webhooks for any failed payments or charge declines.
- [ ] Inspect first 5 production orders to verify warehouse dispatch routing (UK vs NL) and ADR shipping documentation generation.
- [ ] Send VIP launch announcement email broadcast to pre-launch subscriber list.
- [ ] Monitor customer support inbox for any immediate customer inquiries or registration requests.

---

### Emergency Contacts & Operational Leads

| Role | Contact Channel | Escalation Function |
| :--- | :--- | :--- |
| **Store Operations / Merchant Lead** | `derek@coastairbrush.eu` | Catalog, inventory release, B2B approvals |
| **Technical & Shopify Developer** | Development Console / GitHub | Theme bugs, Liquid templates, checkout hooks |
| **UK Fulfillment Warehouse** | UK Hub Logistics Desk | UK dispatch, parcel couriers, stock check |
| **Netherlands Bonded Hub** | Rotterdam 3PL Logistics Desk | EU ADR ground dispatch, customs clearance |
| **Customs Broker / Fiscal Agent** | Rotterdam / Felixstowe Clearance Team | REX statements, duty deferment, PVA/OSS filing |
