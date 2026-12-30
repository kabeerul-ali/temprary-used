# Chapter 02 - Manage products (Part 1)

Platform: Amazon Seller Central India, new interface. Screenshot reviewed 30 Dec 2026. Chapter in progress; other menus and actions not yet opened.

## Purpose
Products > Manage products is the entry point for viewing and managing existing product listings. CRUD means Create, Read, Update, Delete. Exact supported bulk and delete actions will be confirmed by opening their menus without submitting changes.

## Visible navigation tabs
| Tab | Basic purpose (internal workflow pending) |
|---|---|
| Manage products | Existing listings and offers |
| Manage A+ content | Rich product-detail content |
| Manage images | Product listing images |
| Manage videos | Product listing videos |
| Manage experiments | Listing/content experiment entry point |
| View selling applications | Selling approval application entry point |

## Main control bar
| Control | Meaning |
|---|---|
| Add product (dropdown) | Product creation entry point; menu options pending |
| All products (dropdown) | Product view selector; options pending |
| Bulk actions (dropdown) | Multiple records action menu; disabled in screenshot with no selected records. Exact actions pending |
| Save (dropdown) | Save control; scope/options pending |
| Download icon / Settings icon | Visible toolbar icons; exact behaviour pending |

## View tabs and filters
- All: overall list view.
- Fix: list intended for items requiring fixes.
- Enhance: enhancement opportunities.
- Review: review view; exact criteria pending.
- Status, Fulfilment, Variations: filters; exact options pending.
- Funnel icon: additional filter control (options pending).
- Search: product search field (supported identifiers pending).
- Selection checkbox: select a row or multiple rows; exact selection scope pending.
- Product table columns: Product (ASIN, SKU, FNSKU, Condition), Listing status (Next steps), Last updated (Date created).
- Star and expand arrow visible; expand arrow is next test to see child listings. Horizontal and vertical scroll reveal additional fields.

## Variation family (parent/child)
Screenshot shows a variation family with a Parent ASIN, Parent SKU and a Variations (12) badge. The parent is a grouping record; related child listings are the purchasable variants (e.g., size M, L, XL, colours green/black). 12 is the displayed family variation count; individual child stock, price and status are not verified yet.
Example (illustrative): parent SKU BRAND-BRA-PARENT; child SKU BRAND-BRA-GREEN-M.
- ASIN: Amazon catalogue identifier.
- SKU: seller's own identifier.
- FNSKU: Fulfilment Network SKU, used for identifying inventory in Amazon fulfilment workflows.
- Condition: product condition (e.g., New).
- Last updated vs Date created: most recent record update vs original creation date (as labelled).

## Price details panel
An open panel shows the parent ASIN/SKU and Standard price controls.
| Field | Meaning |
|---|---|
| Price (INR) | Offer selling price. Screenshot shows 0.00 with “Price required. Enter a valid amount.” |
| Minimum price (INR) | Minimum price threshold; exact applicability needs verification |
| Maximum price (INR) | Maximum price threshold; exact applicability needs verification |
| Maximum Retail Price (MRP) | Maximum retail price field; use verified product details |
The visible price validation is on the open form, not by itself proof that the listing is inactive. Do not enter an arbitrary price for a parent grouping record; verify actual child offer prices before changes. Min/max pricing fields are not automatically the same as MRP and settlement.

## Next screenshots for verification
1. Close Price details using its X (not the overall workspace X), then show full table including right-hand columns.
2. Expand one variation family with its left arrow and show child rows.
3. Open Add product dropdown; show options.
4. Select one child checkbox (do not submit), open Bulk actions dropdown and show available actions.
5. Show one child row's actions menu and filter menus. No live action submissions.

Public repository notes omit client identifiers and business counts. Illustrated PDF will be completed here as the chapter's screenshot sequence is collected.


## Part 2 - Expanded variation family (screenshot confirmed)

Parent row ke left expand arrow par click karne se child listing neeche indented row mein dikh rahi hai. Parent ASIN / Parent SKU aur child ASIN / child SKU alag hain. Parent ek family/group record hai, jo khud purchase nahi hota; child actual size-colour variant aur sellable offer hai.

| Field | Parent row | Child row |
|---|---|---|
| Product | Generic product title | Specific title with colour and size |
| Identifier | Parent ASIN, Parent SKU | Own ASIN, own SKU |
| Status | Variations (family count) | Active (visible example) |
| Sales | No child sales shown on parent row | Sales and Units sold, last 30 days |
| Inventory | No sellable quantity shown on parent row | Available (FBM), quantity input |
| Variation details | Group expand/collapse | Variation details link |
| Condition | New shown | New shown |

**Illustrative mapping** (not live SKU data): Parent SKU BRA-PARENT; child SKU BRA-GREEN-4XL. Other child records may use different size or colour. Each child's price, stock and status should be audited independently.

- FBM: Fulfilled by Merchant (seller-managed fulfilment); exact shipping method may depend on account configuration.
- Available quantity field: visible child inventory value, not parent quantity. Updating and saving can affect live availability; do not submit during learning.
- Dash (-) under sales/units sold: no value shown; zero sales cannot be assumed just from this symbol.
- Migrated Template link is visible but its purpose needs its own screenshot.
- Last updated column has sorting indicator. Horizontal scrolling exposes additional columns; not yet inspected.
- Active status is visible for this one child. Other child rows and price fields remain to be checked.

### Next verification
Open the Add product dropdown (arrow, not main button) and capture menu options. Then select a child row and open Bulk actions without submitting. Capture horizontal right-side columns and individual row-action menus separately.

## Part 3 - Add product dropdown (confirmed)

Manage products toolbar ka Add product split button hai. Arrow click karne par **Manage Virtual Bundle** option visible hai. Main Add product button ka regular listing workflow abhi open nahi hua hai. Virtual bundle single/bulk listing spreadsheet se alag feature hai.

- Navigation: Products > Manage products > Add product arrow > Manage Virtual Bundle.
- Destination: Other resources > Virtual bundles > New Virtual Bundle.
- Detailed fields and stock/price example: [Virtual Bundles](03-virtual-bundles.md).
- Next: back to Manage products and click main Add product button, not the dropdown. Then inspect regular listing methods and spreadsheet workflow.

## Part 4 - Bulk actions dropdown (screenshot confirmed)

Navigation: Products > Manage products > select row checkbox > Bulk actions.

Screenshot displays exactly three menu items: Delete listing, Close listing, Advertise products. A selected collapsed variation-family parent is visible, not an individually selected child. The toolbar count indicates one selected row, not proof that only one purchasable child would be affected.

| Action | Basic purpose and precautions |
|---|---|
| Delete listing | Remove seller listing/SKU and contributions; deletion of a parent can disrupt variation relationships. Verify selection, fulfilment, stock and exact confirmation before any authorised deletion. Does not guarantee deletion of shared Amazon ASIN. |
| Close listing | Temporarily stop listing offer from being available for sale; distinct from deleting the listing. Exact parent/child scope and confirmation dialog not inspected. |
| Advertise products | Entry point to advertising selected eligible products. Exact campaign flow, eligibility and cost settings not inspected; opening the menu does not establish that an ad ran. |

Bulk actions menu is not the bulk spreadsheet workflow. Price/quantity, product attribute updates, offer creation and other catalogue actions use relevant spreadsheet templates (see [Chapter 05](05-bulk-listings.md)). The Save split button is visible but its options remain unverified.

Next: deselect parent, expand family, select one actual child and compare Bulk actions choices. Then show horizontal table right columns, row actions and Save dropdown separately. Do not choose or confirm Delete/Close, and do not launch advertisements. 

Reference: [Amazon India modify inventory file](https://sellercentral.amazon.in/help/hub/reference/external/G581) (parent-child deletion consequences). [Modify or delete listing](https://sellercentral.amazon.in/help/hub/reference/external/G200216110).

## Part 5 - Save dropdown (saved filters)

The Save split-button arrow opens three visible options: Save, Edit saved filter, Delete saved filter. All three appear greyed out in the supplied screenshot. This menu is for saving/reusing filter views, not for saving price or stock edits. Exact enabling conditions and save-dialog inputs are not yet observed.

- Save: create or save a filter/view configuration.
- Edit saved filter: modify an existing saved filter.
- Delete saved filter: remove a saved filter configuration; not delete product listings.
- If disabled, first inspect available filters and saved views; do not assume the exact prerequisites.

Next: open All products dropdown to inspect view choices.
