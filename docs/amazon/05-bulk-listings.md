# Chapter 05 - Bulk Listings / Bulk CRUD (Hinglish)

Sources: actual Spreadsheet screen, template chooser and two original blank XLSM workbooks reviewed read-only, 30 Dec 2026; current Amazon India help. No upload performed. Product-type-specific workbook and live bulk action dropdown have not been supplied, so exact category schema and UI menu are not confirmed.

## 1. Template selection
Products > Add products > Spreadsheet > Download Blank Template.
| Task | Template | Rule |
|---|---|---|
| Add offer on existing ASIN | Get Listing Loader | Existing catalogue only, use exact child ID for variations |
| Create new catalogue product or variation family | Download Product Spreadsheet | Choose actual product type(s), language and marketplace |
| Existing price/stock | Get Price & Quantity Template | Existing SKU only; no new offer or full product detail edits |
| Change product details | Update product details | Recent processing summary, Category Listings Report, or blank Product Spreadsheet with Edit (Partial Update) |
| Special use cases | Get Other Templates | Category-specific inventory / Automate Pricing links |
| Re-download | Previously generated templates | Search/filter generation history; download latest spreadsheet |

The Listing Loader generator accepts up to 500 IDs for a prefilled sheet; leave blank to generate blank sheet for larger work. Product IDs tab's 1,000 lookup limit is a separate workflow. Product Spreadsheet generator: English (Amazon.in), search correct type (e.g. bra), choose store; actual type fields vary.

## 2. Workbook structure (both supplied XLSM files)
7 sheets: Instructions, Data Definitions, Dropdown Lists, AttributePTDMAP, Template, Conditions List, Valid Values. Hidden/internal sheets must not be altered.
Actual Template layout: row 4 visible column labels, row 5 machine attribute keys, row 6 examples, new data starts row 7. Rely on the downloaded version's headers/metadata and never submit sample rows. Excel instructions may refer to older row numbering; inspect actual rows. Use Excel, do not alter headings, delete columns, rename tabs, or blindly paste over validations. Keep original separately.
- Required: must have valid data.
- Conditionally required: depends on other values.
- Optional: only applicable data. Blank partial-update fields are not a universal delete instruction.
- Red borders: required/validation; gray fields may not need entries, check your template.
- Valid Values: choose exact allowed dropdown label.

## 3. ListingLoader.xlsm (143 populated header columns)
| Group | Typical actual fields |
|---|---|
| Listing Identity | SKU (required), Listing Action (Create or Edit / Delete) |
| Product Identity | External Product ID Type/ID; Merchant Suggested ASIN (conditional) |
| Product Details | Manufacturer, unit count, HSN, manufacturer/importer/packer information, item weight |
| Offer | Skip Offer, condition, tax code, max order quantity, gifts, offer-specific image URLs |
| Fulfilment and pricing | Channel code, quantity, handling time, standard/sale prices, MRP, B2B price etc. |
| Shipping | Shipping template, item and package length/width/height/weight and units |
| Safety & Compliance | Origin, batteries, hazardous goods etc. where applicable |

This template cannot create a new ASIN; it matches existing catalogue. Use own actual SKU and the exact existing child ASIN. Data Definitions marks HSN entity/value required in this file. Other fields can become required according to conditions. Use truthful classification only.
Example for authorized seller: DEMO-BRA-GREEN-M, Create or Edit, verified existing child ASIN, New condition, correct channel, stock and price, actual HSN. Do not copy arbitrary sample ASIN or fake barcode. A delete action is destructive and must be confirmed separately.

## 4. PriceAndQuantity.xlsm (34 populated header columns)
| Group | Actual columns / meaning |
|---|---|
| Listing Identity | SKU; only universally necessary column per Instructions |
| Fulfilment | Fulfillment Channel Code; Quantity, Handling Time, Restock Date, Inventory Always Available |
| Consumer pricing | Your Price INR, Maximum Retail Price, Pricing Rule, Minimum/Maximum Seller Allowed Price, Sale Price and Sale Start/End Date, release/stop dates |
| B2B pricing | Your Price, MRP, seller min/max, release/stop dates; quantity price type and five threshold/price pairs |
| Shipping | Shipping Template (conditional) |

Data Definitions marks channel Required while Instructions qualifies that channel is needed when changing inventory-related fields. Validate actual template and reflect existing fulfilment. Quantity conditional for merchant fulfilled, and quantity/always-available are alternative values. Dates YYYY-MM-DD. Price fields are optional depending on target changes. MRP = printed verified price, not twice settlement by default. Seller min/max are controls, not MRP.
**FBA warning:** workbook specifically warns that entering quantity for FBA can convert a SKU to merchant-fulfilled; FBA stock determined by inventory received by Amazon. Never change FBA quantity/channel blindly.

Training example for existing merchant-fulfilled SKU: DEMO-BRA-GREEN-M, existing valid channel from dropdown, quantity 50, consumer price Rs 699. Do not populate other attributes unless required and approved. If changing only price, target only the relevant segment; confirm existing state and validation. Do not input arbitrary minimum/maximum, MRP, dates or B2B tiers. Use approved numeric values.

Delete Offer: supplied Instructions allow the relevant audience's Your Price dropdown to select Delete Offer instead of price. This removes the chosen audience offer; it is different from Delete listing/SKU. Do not experiment on live listings.

## 5. New catalogue Product Spreadsheet
Choose correct product type(s), marketplace, language, generate and download template. Populate per-SKU required fields (brand, item identity, ID/exemption, images, content, category attributes, compliance, offer). No universal header list: category template determines required and allowed values. Parent/child must follow supported variation theme. Parent groups non-purchasable family; each child own SKU and size/colour values, IDs where required and offer.
Illustrative mapping (NOT literal template headers):
- DEMO-BRA-PARENT: parent family, approved theme size/colour.
- DEMO-BRA-GREEN-M: child, parent SKU, green/M, valid identifier/exemption, price and actual quantity.
- DEMO-BRA-GREEN-L: child, parent SKU, green/L, own valid identifier/exemption, offer.
Use exact category-specific column labels and valid values downloaded from Amazon. No unsupported theme, unrelated products, or parent quantity/price.

## 6. Bulk update product details
Screenshot options:
- Recent submissions: Check Upload Status > download processing summary for a recent feed (last 50 submissions shown in help panel), edit required records and re-submit.
- Existing catalogue: Inventory Reports > Category Listings Report > request/download > inspect correct SKU values > edit/re-submit as allowed.
- Blank Product Spreadsheet > Listing Action Edit (Partial Update) > SKU plus chosen attributes; include conditionally required fields.
Backup existing records before any changes; save versioned copy. Use partial update rather than full create/replace when only targeted attributes need editing. Full replacement semantics vary by template/action, do not assume blank field preservation. Some product identity fields are locked and displayed detail page may reflect other contributors.

## 7. Close vs Delete vs zero stock
- Zero quantity: temporary unavailability for merchant-fulfilled offer; not equivalent to deleting SKU.
- Close listing: availability action; exact menu/status in new UI not yet inspected. FBA inventory requires correct fulfilment process rather than merchant quantity edits.
- Delete listing: Product Spreadsheet SKU + Listing Action Delete; removes seller offer and contributions, not necessarily shared ASIN. Parent deletion may break family relationships, child deletion removes its relationship. Confirm stock/fulfilment, parent-child impact and authorized action first.
- Delete Offer in Price & Quantity applies to intended customer segment per workbook.

## 8. Upload and processing
Add products > Spreadsheet > Upload file (Excel, TSV). Optional email feed notifications; image auto-correction requires review and authority, not a guaranteed fix. Submit products only after approval. Start small (workbook recommends up to 15 products for testing). Before uploading: check exact SKU counts, duplicates, prices, stock, category, IDs, mandatory data, image access, scopes and intended operations.
Check Upload Status: monitor date/time, batch ID, processed/success counts. Download processing report; errors block affected records, warnings may allow listing but require follow-up. Fix only affected rows/attributes, validate and re-upload. Preserve original file, report and final approved changes. Then Manage products check statuses, stock, price, images, variants and customer-facing detail page. Processing success ≠ final visual accuracy.
Template download history = generated spreadsheet history, not upload success history.

## 9. Official references
- [Inventory file upload](https://sellercentral.amazon.in/help/hub/reference/external/G201576410)
- [Modify inventory file / partial update / delete](https://sellercentral.amazon.in/help/hub/reference/external/G581)
- [Edit listing](https://sellercentral.amazon.in/help/hub/reference/external/G201116090)
- [Processing report](https://sellercentral.amazon.in/help/hub/reference/external/611)
- [Review processing report](https://sellercentral.amazon.in/gp/help/external/G200194300)
- [Modify or delete listing](https://sellercentral.amazon.in/help/hub/reference/external/G200216110)
- [Variation relationships](https://sellercentral.amazon.in/help/hub/reference/external/GH3RMVV3ZDYRRQ5S)

## Illustrated PDF
[Open screenshot-based PDF](../../pdf/amazon/Amazon_05_Bulk_Listings.pdf)
