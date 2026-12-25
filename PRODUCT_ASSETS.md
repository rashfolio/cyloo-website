# Cyloo screenshot handover

All 22 image pairs are missing at handover. The 16 desktop or detail views currently show labelled illustrations. The six optional phone views default to the responsive desktop presentation. Dark variants are optional. The industry explorer reuses product overviews, so no separate industry images are needed.

## Adding approved captures

1. Use only approved product views with private data removed. Keep planned functionality out of live captures. Export WebP without browser borders, extra shadows or margins.
2. Create the listed subdirectories under **public/images/** as needed. Both filename columns are relative to that directory. Match case exactly. Supply desktop before mobile and light before dark.
3. Run `npm run build` again and redeploy. The server checks each path in `lib/assets.js` at build time and records its availability. No client-side probing or manual flag edits are needed. One desktop file can serve both themes. A light mobile file enables the portrait hero up to 620px wide. The dark mobile file defaults to that light version.
4. Run `npm test` with Chrome installed. Inspect both themes and verify the approved framing, labels and alternative text in each context. Detail views use cover cropping. Other views preserve proportions within their frames. Removing both desktop files and rebuilding restores the illustration.

## Inventory

| Product | Placement | Capture | Ratio | Pixels | Light | Dark |
|---|---|---|---|---|---|---|
| Platform | Homepage hero | Connected business overview | 16:10 | 2880×1800 | `products/hero/cyloo-platform-desktop.webp` | `products/hero/cyloo-platform-desktop-dark.webp` |
| Platform | Mobile homepage hero | Native phone overview | 6:13 | 1080×2340 | `products/hero/cyloo-platform-mobile.webp` | `products/hero/cyloo-platform-mobile-dark.webp` |
| CRM | Product grid, industry explorer, product hero and applications | Lead management | 16:10 | 2400×1500 | `products/crm/crm-overview.webp` | `products/crm/crm-overview-dark.webp` |
| CRM | Second product editorial | Sales pipeline | 4:3 | 1600×1200 | `products/crm/crm-detail.webp` | `products/crm/crm-detail-dark.webp` |
| CRM | Phone product hero | Lead management on mobile | 6:13 | 1080×2340 | `products/crm/crm-mobile.webp` | `products/crm/crm-mobile-dark.webp` |
| ERP | Product grid, industry explorer, product hero and applications | Resource planning | 16:10 | 2400×1500 | `products/erp/erp-overview.webp` | `products/erp/erp-overview-dark.webp` |
| ERP | Second product editorial | Operational visibility | 4:3 | 1600×1200 | `products/erp/erp-detail.webp` | `products/erp/erp-detail-dark.webp` |
| ERP | Phone product hero | Resource planning on mobile | 6:13 | 1080×2340 | `products/erp/erp-mobile.webp` | `products/erp/erp-mobile-dark.webp` |
| E-Invoicing | Product grid, industry explorer, product hero and applications, first editorial | Invoice management | 16:10 | 2400×1500 | `products/e-invoicing/invoicing-overview.webp` | `products/e-invoicing/invoicing-overview-dark.webp` |
| E-Invoicing | Second product editorial | Document tracking | 4:3 | 1600×1200 | `products/e-invoicing/invoicing-detail.webp` | `products/e-invoicing/invoicing-detail-dark.webp` |
| E-Invoicing | Phone product hero | Invoice management on mobile | 6:13 | 1080×2340 | `products/e-invoicing/invoicing-mobile.webp` | `products/e-invoicing/invoicing-mobile-dark.webp` |
| Property Management | Product grid, industry explorer, product hero and applications, first editorial | Property portfolio | 16:10 | 2400×1500 | `products/property-management/property-overview.webp` | `products/property-management/property-overview-dark.webp` |
| Property Management | Second product editorial | Rental workflows | 4:3 | 1600×1200 | `products/property-management/property-detail.webp` | `products/property-management/property-detail-dark.webp` |
| Property Management | Phone product hero | Property portfolio on mobile | 6:13 | 1080×2340 | `products/property-management/property-mobile.webp` | `products/property-management/property-mobile-dark.webp` |
| POS | Product grid, industry explorer, product hero and applications, first editorial | Retail transactions | 16:10 | 2400×1500 | `products/pos/pos-overview.webp` | `products/pos/pos-overview-dark.webp` |
| POS | Second product editorial | Customer experience | 4:3 | 1600×1200 | `products/pos/pos-detail.webp` | `products/pos/pos-detail-dark.webp` |
| POS | Phone product hero | Retail transactions on mobile | 6:13 | 1080×2340 | `products/pos/pos-mobile.webp` | `products/pos/pos-mobile-dark.webp` |
| CRM | Home and CRM editorial | Pipeline with lead context | 16:10 | 2400×1500 | `products/crm/crm-pipeline.webp` | `products/crm/crm-pipeline-dark.webp` |
| ERP | Home and ERP editorial | Resource planning and operations | 16:10 | 2400×1500 | `products/erp/erp-operations.webp` | `products/erp/erp-operations-dark.webp` |
| Platform | Home editorial and technology | Connected information view | 16:10 | 2400×1500 | `technology/connected-intelligence.webp` | `technology/connected-intelligence-dark.webp` |
| Platform | Technology | Connected workflow | 16:10 | 2400×1500 | `technology/automation.webp` | `technology/automation-dark.webp` |
| Platform | Technology | Business intelligence view | 16:10 | 2400×1500 | `technology/analytics.webp` | `technology/analytics-dark.webp` |
