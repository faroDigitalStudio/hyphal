# Hyphal Health Co.

A static, six-page storefront and mushroom field guide for Hyphal Health Co. Version 2.3, December 18, 2026.

## South Texas coast edition

The original logo uses #2F4C88 with a silver thread. Keep that color in the header, shop links and controls. Deep navy and sky blue carry the field guide and contact section. The warm photography, sunlight, and uncoated paper colors provide contrast. The generated Rise & Rest sunrise in `assets/img/rise-rest-driftwood.webp` takes inspiration from the Lower Laguna Madre. It depicts the pair resting on weathered driftwood at an imagined shoreline. The moving highlights follow the water reflection across responsive crops. If the composition changes, adjust the reflection coordinates and the container proportions in main.css.

The field guide leads with one question and a specific finding per species. Sixteen expandable notes link to the source papers. Each of the five mushrooms has three or four notes. The Cordyceps example illustrates a Stroop task. It collects no data and assigns no score.

The story illustration and contact engraving are valley.webp and colony.webp. An inline SVG filter maps dark ink in the original colony engraving to pale blue while leaving the paper transparent. The network grows along curved filaments once per page load. The spore print, branching mycelium and small mushrooms are SVG elements drawn in main.js. The footer uses local copies of the five sister brand marks from their current websites. Replace individual files under assets/img/network if a brand changes. The rotating seal, birds, spores and other motion respect the reduced motion setting.

## Deployment

The downloadable ZIP has index.html at its root. The private preview keeps the same public files in dist. No build step, package install, API key or framework is needed. For GitHub Pages, copy the public files into the existing publishing directory. Preserve CNAME, .git, verification files and any unrelated material. For Cloudflare Pages, select the directory containing index.html. Keep hyphalhealth.com as the canonical production domain. The preview does not change DNS or the live store.

### Launch checks

- Check current labels, ingredient lists, current pricing, fulfillment and formulation before publishing. The card art and hero are styled interpretations. The detail views use optimized images and label art retrieved from Square. Small lettering in generated images is illustrative. Verify the claims on existing label artwork separately. Rise and Rest ingredients follow the previously linked blend sheets.
- Confirm intended visibility of Smarty Paws, Sleepy Paws and Bone Combo. Their individual public URLs worked even though the store’s Shop All view showed 16 results. The rebuild includes all 19 URLs. Mushroom Chips showed out of stock. Its button checks availability on Square.
- Verify the Formspark domain restrictions, recipients and reply behavior. Test one inquiry from the production origin. This build uses the supplied endpoint, a honeypot, JSON submissions, reply email and a distinct subject per topic. The merch path records a request and consent. It does not enroll people automatically or send a campaign.
- Review a small and large bottle, a mixed cart, shipping and a local delivery address at Square before launch. No order has been placed. No payment details pass through the static site.
- Check the existing GA4 property on the live domain. Analytics run only on hyphalhealth.com and www.hyphalhealth.com. Events include product_open, filter_products, read_research, square_click and generate_lead. Product-specific square_click events include offer_key. Use Square orders to measure sales.

## Editing

| File | Purpose |
| --- | --- |
| index.html | Homepage, five research entries, journal and PubMed links, story, form, FAQ |
| daily-support.html | Tinctures |
| sips-and-mixes.html | Teas and brewing accessories |
| foods.html | Snacks & Pantry, including a place for seasonings when released |
| pets.html | Dog treats |
| goods.html | Merchandise and workshop interest |
| assets/css/main.css | Type, colors, responsive layout, motion and reduced motion |
| assets/js/products.js | One shared catalog with 15 product groups and 19 Square item URLs |
| assets/js/main.js | Filters, navigation, product details, inquiry fields, form submission and analytics |
| assets/img/cards | Editorial images used in product grids |
| assets/img/store | Square product images, named by the stable offer key |
| assets/img/fungi-0.webp through fungi-4.webp | Species illustrations in field guide order |
| assets/fonts | Locally served Fraunces and DM Sans with their licenses |
| sitemap.xml | Six canonical page URLs |

### Products and deep links

The first four product groups are featured. To add an item, copy an object in `assets/js/products.js`, assign a unique short `id` and an existing category, and supply one card photo. For each sellable option include the following fields.

| Field | Example | How to maintain it |
| --- | --- | --- |
| key | rise-rest-combo-2-fl-oz | A unique, permanent lowercase key. Use letters, numbers and hyphens. Start with a letter. |
| size | 2 × 2 fl oz | Show what is in the package. |
| priceCents | 5000 | Set the display price in whole US cents. Update it when Square changes. |
| path | rise-rest-combo-2-fl-oz/YIK6T3VJRWZE2RMACAKCOIHF | Copy everything after /product/ in the public Square URL. Recheck after renames. |

Save the Square detail photo as `assets/img/store/{key}.webp`. The initial keys match the old URL slugs. Keep keys and filenames stable when a path or display name changes. Preserve option order for older numeric links such as `/#item/duo/2`. New links use the key. The six HTML pages share navigation markup. Update all six when changing shared links.

### Field guide maintenance

Keep the question and strongest relevant finding near the illustration. Place study design, sample, preparation and outcome in the expandable note with a direct link. Distinguish studies of individual species, other blends, animals and isolated cells from studies of a retail formula. Review sources quarterly. Update the visible count when adding a note and keep the species-specific details group name.

The field guide links directly to journal articles and PubMed. Updating a spreadsheet will not change the site text. Keep the research files separate from the public website. The original December exports provided leads for the revised workbooks. The row references below refer to those original exports.

- **Lion’s Mane** links to [Mori’s 16-week trial](https://pubmed.ncbi.nlm.nih.gov/18844328/). The guide pairs it with [an eight-week trial](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2026.1904820/full) and [a study of nerve cell branching](https://pubmed.ncbi.nlm.nih.gov/36660878/).
- **Rise** row 4 combines a reference to [Chen’s Cs-4 trial](https://pubmed.ncbi.nlm.nih.gov/20804368/) with a link to [Hirsch’s mushroom blend study](https://pubmed.ncbi.nlm.nih.gov/27408987/). They used different preparations and measured different outcomes. The guide treats them separately.
- **Rest** row 5 points to [a holy basil trial](https://pubmed.ncbi.nlm.nih.gov/36185698/). The reishi entry draws from [Mitra](https://pubmed.ncbi.nlm.nih.gov/39241163/) and [Tang](https://pubmed.ncbi.nlm.nih.gov/15857210/). The chaga cellular study credits [Park](https://pubmed.ncbi.nlm.nih.gov/15630179/).
- **Dogs** prompted the gut health question. [The beagle trial](https://pubmed.ncbi.nlm.nih.gov/42799681/) studied a four-ingredient blend. Keep the study separate from product claims about the dog treats.

## Useful destinations after the production update

| Suffix on hyphalhealth.com | Opens |
| --- | --- |
| /#products/all | The complete catalog |
| /#products/pantry | Snacks & Pantry |
| /#item/duo/rise-rest-combo-2-fl-oz | The two-ounce Rise & Rest pair |
| /#item/rise/rise-tincture-1-fl-oz | The one-ounce Rise bottle |
| /#research/lions-mane | Lion’s Mane field notes |
| /#wholesale | Wholesale intake |
| /#contact/speaking | Event, audience, topic and budget |
| /#contact/partners | Partnerships |
| /#contact/markets | Market invitations |
| /#contact/goods | Merch interest |
| /#contact/product/bloom | A question about NeuroBloom |

Use Copy link inside product details on the public domain for QR codes. Links copied in a private preview go to the private preview. Keep the existing /#why-mushrooms and /#faq anchors for older links.

## Commerce plan for 2027

**First, keep one store.** Use Hyphal for discovery, Square for cart, payment, in-person sales and fulfillment. Match Square’s colors, logo and photography. If the subscription already allows a custom subdomain, connect shop.hyphalhealth.com to the existing online store and verify the direct links before changing storeURL in products.js and the store links in the HTML. Keep the current hostname if the upgrade is hard to justify.

### Prepare the catalog now

Keep the separate `Hyphal-Square-Mapping.csv` worksheet private. It is a cross-reference for 19 options and has no import or sync function. The keys, prices and public links come from this build. Fill the blank fields using the merchant catalog. Keep identifiers as text in your spreadsheet editor to preserve leading zeros.

1. Match each option to a distinct SKU and its Square **item variation ID**. The identifier from a storefront URL and the parent item ID serve different purposes. Use the Square Catalog API for variation IDs if needed. Check the price and inventory location in Square.
2. Assign fulfillment and a shipping profile. Mark booth stock separately from items shipped to the buyer. Keep local pickup limited to eligible stock. Decide how bundles affect component inventory before adding a cart.
3. For merch, track separate SKUs for physical booth inventory and made-to-order items, even for the same graphic. Record the Printify shop, product and variant for each size and color. Keep API credentials out of the worksheet, JavaScript and repository.
4. Pilot one design through the Idle Prophets workflow. Confirm the sample, shipping rate and lead time. Test a shirt and a tincture in the same order, including separate shipments and refunds, before automating.

### Add a cart when the handoff justifies it

Use Hyphal to keep a list of offer keys and quantities. A small server endpoint, such as a Cloudflare Worker, can look up the mapped Square variations, validate quantities, confirm current prices and stock, and calculate tax and shipping for the chosen destination. Create a multi-item order with Square’s Checkout API using an idempotency key per checkout attempt. Redirect once to the returned Square-hosted payment page. This creates a separate checkout, independent of any existing Square Online basket. Test discounts, local delivery and tax before enabling it. Keep direct item links as a fallback.

For Printify, begin with manual approval. Once a verified Square payment is complete, route only mapped made-to-order lines to the printer. Store order and line references to prevent duplicate fulfillment on retries. Keep self-fulfilled goods and in-person purchases out of the print queue. Use server-side secrets, confirm address and shipping choices, and reconcile tracking and cancellations. Printify lists its API for custom channels. There is no automatic Printify handoff in this release.

**Wholesale.** Start with inquiries. Decide the price, case pack, shelf life, lead time and smallest order per item before issuing a line sheet. Use responses about volume and timing to prioritize accounts. Send a quote or invoice once quantities, availability and delivery are agreed. No wholesale rates or stock guarantees are published here.

### Integration references

- [Square Online cart handoff discussion](https://developer.squareup.com/forums/t/does-on-demand-delivery-dispatch-via-the-orders-api-or-is-it-square-online-only/27379)
- [Square order checkout and catalog variations](https://developer.squareup.com/docs/checkout-api/square-order-checkout)
- [Square custom subdomains](https://squareup.com/help/us/en/article/6966-use-a-custom-subdomain-with-your-online-store)
- [Square catalog item variations](https://developer.squareup.com/reference/square/objects/CatalogItemVariation)
- [Printify orders and custom integrations](https://developers.printify.com/)
- [Printify sales channels](https://help.printify.com/hc/en-us/articles/4483630572945-Which-sales-channels-does-Printify-integrate-with)
- [Formspark JSON submissions](https://documentation.formspark.io/examples/ajax.html)
