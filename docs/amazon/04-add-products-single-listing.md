# Chapter 04 - Add Products / Single Listing (Hinglish)

Evidence: actual user screenshots, 30 Dec 2026; Amazon India official help pages checked for supporting general workflow. Steps after Product Identity are documentation-based, not all live UI fields verified. Never submit training examples.

## 1. Product, listing and offer
- Catalogue product / ASIN: customer-facing product identity and shared details.
- SKU: seller ka unique internal identifier. ASIN aur SKU interchangeable nahi hain.
- Offer: seller-specific selling price, condition, stock and shipping/fulfilment.
- Existing exact product on Amazon? Match that ASIN and add your offer, rather than duplicate its catalogue page.
- New unique product? Create a new listing with accurate identity, category, attributes and offer. Amazon assigns ASIN when catalogue product is created.

## 2. List Your Products: six routes
Navigation: Products > Manage products > main Add product button (not arrow).
| Method | Input | Result / use |
|---|---|---|
| Search | Product title, description, keywords | Find existing catalogue item/variation to sell or copy; inspect family, extend valid variations or add offer |
| Product image | Up to 3 images, short description/keywords up to 100 words; optional brand voice | AI suggests new listing content; review before use |
| Product IDs | Up to 1,000 UPC/EAN/ISBN/ASIN IDs | Look up exact existing products. Beyond that use listing loader according to screen |
| Web URL | Single product page on authorized brand site | AI proposes listing content. Publicly accessible URL and rights to use content needed; avoid unauthorized retailer URLs |
| Blank form | Manual item name, type, category and other attributes | Build one listing or valid new variation family |
| Spreadsheet | Excel or TSV | Bulk creation/update; see [Chapter 05](05-bulk-listings.md) |

Product image screen supports JPG/JPEG/PNG/GIF and displays 10 MB maximum. Optional brand voice can be saved for future listings; do not enable on client account during training. In image/URL generated content, verify facts, claims, brand, dimensions and legal compliance. Do not invent features.

## 3. Blank form: Product Identity
Go to Blank form > Start. Screenshot shows initial Classify your product page; next sections initially unavailable until required identity fields are completed.

| Field/control | Meaning and safe method |
|---|---|
| Item Name | Customer-facing title. Use accurate brand/product descriptors; no false promotional claims |
| Product Type | Category schema defining applicable fields; choose by search or browse; Select confirms. Star marks favourite |
| Recommended Browse Nodes | Customer-facing classification; choose actual matching category, not an unrelated node |
| Variations | Enable only for same product with valid category-supported differences (e.g. colour/size) |
| Item Highlight | Short feature/benefit phrases; screen says shown for item names under 75 characters; avoid repeating title |
| Brand Name | Actual product brand, consistent with product/packaging; use unbranded switch only when genuinely unbranded |
| External Product ID | Correct barcode type and value (e.g. UPC/EAN) or valid exemption; not SKU |
| This product does not have a Product ID | Indicates absent ID; does not automatically grant permission to list |
| Approval Required / View | Screen flags one restriction requiring approval to list without ID; view application if appropriate |
| Generate Listing Content / Try now | AI helper using text or images |
| Filter attributes: Recommended | Visible filter; other filter settings not inspected |
| Save product details for future listings | Preference toggle, avoid saving test values |
| Submit | Live listing submission; don't click for learning |
| Save as draft | Saves draft; not published listing. Avoid unintended draft changes |
| Cancel | Exit form; any confirmation not verified |

Screenshot selected Baby > Baby Care > Bathing > Baby Soaps, Product Type Skin Cleaning Agent, but item name was "xyz toy". This is deliberately mismatched demo data: NOT valid classification for a toy or sports bra. Choose actual category and product type. Correct classification affects required attributes, discoverability and compliance.

GTIN: use authentic assigned ID or apply for permitted GTIN exemption. Approval is category/store-dependent and existing approved exemption may apply. Brand approval, permission to sell and GTIN exemption are separate checks. An exemption isn't brand registration. Do not bypass requirements with fake IDs or Generic brand.

## 4. Remaining tabs (general documentation-backed guidance, category-dependent)
| Section | Typical fields / purpose |
|---|---|
| Description | Product description, bullet points, images; clear factual information |
| Product Details | Manufacturer, model/style, dimensions, material, colour, size, unit count, category-specific attributes |
| Offer | SKU, condition, selling price, MRP where needed, inventory, fulfilment and shipping |
| Safety & Compliance | Country of origin, manufacturer/packer/importer particulars, applicable tax/classification, battery/hazmat and product-specific requirements |
| Variations | If supported, select permitted theme then define valid child combinations; exact UI not observed |

These are typical concepts, not a universal required-field list. Use live required markers and current product-type template. Do not assume tax codes or weights from sample data.

## 5. Example: sportswear (training only)
Title: ExampleBrand Women's Front-Zip Sports Bra
Type: choose matching bra product type in real search; don't choose Baby Soaps.
Brand: verified actual name. SKU: DEMO-BRA-GREEN-M. Size M, green, material based on label. Title, description, images and bullet points must accurately reflect this exact variant. Price Rs 699, quantity 50, MRP Rs 999 are illustration only; actual retail price and stock from approved data.
Bullet example: Front-zip closure; Racerback design; Removable pads (only if verified for actual product).
Description example: "A women's sports bra with a front-zip closure and racerback design. Refer to the product's size chart to select the appropriate fit." Never claim support level, certifications or materials without evidence.
Title note: newer Amazon India title help retrieved states 75-character limit for covered product types; older marketing guide still says 200. Follow current specific help and category-specific validation, not the older general limit. Avoid repeated words, promotional phrases and irrelevant keywords.
Main image should accurately identify the exact product/colour, white background where applicable; follow image/category guide. Use supporting angles/details, no unrelated items.

## 6. Parent-child and CRUD
A parent groups valid variants; child has own ASIN/SKU and sellable offer. Related products must share brand and product type, differ only in allowed theme fields; don't group unrelated items or virtual bundles. Use child ASIN for matching an existing specific variant. To edit single listing, Manage Products > find SKU > Actions/Edit > appropriate tab > save; seller contribution may not become displayed immediately. Some identity attributes are locked. Close/zero-stock and Delete are different; check fulfilment and relationship consequences first.

## 7. Official sources
- [List products on Amazon India](https://sell.amazon.in/sell-online/list-your-products?lang=en-IN)
- [GTIN exemption](https://sellercentral.amazon.in/gp/help/external/G200426310?locale=en-US)
- [Product ID requirements](https://sellercentral.amazon.in/gp/help/external/200317470?language=en_IN)
- [Product title guidelines](https://sellercentral.amazon.in/gp/help/external/GYTR6SYGFA5E3EQC)
- [Image requirements](https://sellercentral.amazon.in/help/hub/reference/external/G9D4LHG7VDLCMHTY)
- [Variation relationships](https://sellercentral.amazon.in/help/hub/reference/external/GH3RMVV3ZDYRRQ5S)
- [Edit listing and product information](https://sellercentral.amazon.in/help/hub/reference/external/G201116090)

## Illustrated PDF
[Open screenshot-based PDF](../../pdf/amazon/Amazon_04_Add_Products.pdf)
