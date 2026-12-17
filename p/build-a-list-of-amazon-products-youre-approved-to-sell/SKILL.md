---
name: build-a-list-of-amazon-products-youre-approved-to-sell
description: "Use smaller Amazon sellers’ catalogs to check selling eligibility in bulk with Keepa and Source Stock. Clean the resulting brand list and use it to narrow a second Keepa search. Work through the exports with the user to separate confirmed approvals from promising products that still need verification."
---

# Build a List of Amazon Products You’re Approved to Sell

## Purpose

Help the user build an account-specific spreadsheet of approved Amazon listings and a separate shortlist of products worth researching. Use bulk eligibility checks before investing time in individual sourcing decisions.

## When to use

Use this workflow when Amazon selling restrictions make individual product searches inefficient, or when the user wants to expand an existing list of eligible products.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which Amazon marketplace are you selling in, and does your seller account already have sales?
2. Which tools can you access today — SellerAmp, Keepa Product Finder, Source Stock Gate Scanner and Seller Central?
3. Do you have a starting Amazon listing, seller IDs, an ASIN export or an approved-products export?
4. Do you want a broader product search or fast-moving products, and what minimum selling price suits your costs?
5. Do you use a prep center, and which brands or product categories would you like to exclude?

## Branching plan based on answers

The branch rules and With the user: instructions are this playbook’s adaptations, not the creator’s claims.

- **Starting from scratch:** Begin with storefront discovery. If the user already has seller IDs, start at step 2. For an ASIN export, start at step 4. For an approved-products export, start at step 6.
- **Account with existing sales:** Include a separate review of restricted listings using Verify. For a new account without sales, prioritize the scanner’s existing approvals.
- **Broader search:** Use the demonstrated minimum of 50 monthly purchases. For fast movers, use 500. Apply the user’s price floor and exclusions when building the search.
- **Missing tools:** Ask the user to paste available exports or rows into chat and process those directly. If bulk scanning is unavailable, prepare an ASIN checklist for manual Seller Central checks. Mark unverified rows as pending. If Keepa is unavailable, return the cleaned brand list and proposed filters for later use.
- **No approvals:** Return the scan summary and collect another batch of storefronts before attempting brand-based research.

## Step-by-step actions

1. Open a Bambu Lab product as a starting point and collect several smaller seller storefronts [Source 1, 02:00]. Sellers with around 30–50 reviews can also be included [Source 1, 02:30]. With the user: Choose a starting listing and assemble a small table of storefronts and review counts.
2. Copy each seller ID from SellerAmp into the Seller IDs section of Keepa Product Finder, one at a time [Source 1, 02:30]. With the user: Compile the IDs, remove repeated entries and record the combined product count shown by Keepa.
3. Select Find Products, locate the ASINs tab, export the CSV and copy the ASIN column [Source 1, 03:00]. With the user: Prepare a single-column batch of ASINs and record how many unique listings it contains.
4. Paste the ASINs into Gate Scanner and start the bulk eligibility scan for the storefront [Source 1, 03:30]. With the user: Review the Source Stock results and summarize the submitted, approved and unresolved listings.
5. For an established account, use Verify on listings requiring approval to check for automatic approval in Seller Central, then export the approved list [Source 1, 04:00]. With the user: Record any confirmed additional approvals and keep unresolved listings separate from the approved spreadsheet.
6. Inspect the exported ASIN and brand columns for inaccurate brand labels [Source 1, 04:30]. Use Gemini or another AI assistant to remove duplicates and identify questionable brand entries [Source 1, 05:00]. With the user: Preserve the original labels, create a cleaned brand column and put uncertain names into a review list.
7. Open a fresh Keepa Product Finder search and enter the cleaned brands individually in the brand section [Source 1, 05:30]. Set Bought in the past month to a minimum of 50 for a broader search or 500 for fast movers [Source 1, 06:30]. Apply Amazon out of stock and a minimum price, using $5 or the $20 prep-center example as reference points [Source 1, 07:00]. Set the minimum new offer count to three [Source 1, 07:30]. With the user: Apply the agreed filters and exclusions, then record the remaining listing count and the search settings.
8. Select Find Products and inspect the pink line in the Keepa results [Source 1, 08:00]. Favor listings where that line fluctuates without a sharp decline or trends upward [Source 1, 08:30]. Look for evidence of smaller sellers getting sales [Source 1, 09:00]. With the user: Build a shortlist with ASIN, brand, observed price trend, seller observations, eligibility status and next research task.

## Checks / done criteria

- The spreadsheet contains an approved-products table with ASIN, original brand, cleaned brand and confirmation status.
- Every approved ASIN is supported by an account-specific scan or Seller Central confirmation.
- Duplicate brand names are consolidated, and uncertain labels remain visible for review.
- The Keepa search settings and resulting product count are recorded when available.
- Newly discovered listings remain pending until their individual eligibility is checked. Approval for one ASIN does not establish approval for every product from that brand.
- The user receives a copyable spreadsheet table or CSV, plus a separate research shortlist. If approvals are unavailable, return the pending checklist and identify the missing verification step.
- Eligibility alone does not establish profitability. Check purchase costs, Amazon fees, preparation expenses and price risk before buying inventory.

## Sources

1. [The New Way to Find Ungated Winning Amazon FBA Products in 2026](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=120s)
   - [02:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=120s) — Uses a Bambu Lab listing to find and open several smaller seller storefronts.
   - [02:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=150s) — Includes sellers with around 30–50 reviews and transfers seller IDs individually from SellerAmp into Keepa Product Finder.
   - [03:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=180s) — Runs Find Products, exports a CSV from the ASINs area and copies the ASIN column.
   - [03:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=210s) — Pastes ASINs into Gate Scanner and runs a storefront-specific bulk approval check.
   - [04:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=240s) — Uses Verify to check potential automatic approvals in Seller Central for established sellers and exports the approved list.
   - [04:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=270s) — Identifies the ASIN and brand fields in the export and warns that some brand labels may be inaccurate.
   - [05:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=300s) — Uses Gemini to deduplicate brand names and identify entries that may be incorrectly branded.
   - [05:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=330s) — Starts a new Keepa Product Finder search and enters cleaned brand names individually.
   - [06:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=390s) — Demonstrates minimum monthly purchase filters of 500 for fast movers and approximately 50 for a broader selection.
   - [07:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=420s) — Applies Amazon out of stock and discusses minimum prices of $20 for prep-center users and $5 for the demonstration.
   - [07:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=450s) — Uses a minimum of three sellers to narrow the product results.
   - [08:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=480s) — Runs Find Products and identifies the pink line in Keepa results as a screening signal.
   - [08:30](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=510s) — Looks for a pink line that fluctuates without collapsing and preferably trends upward.
   - [09:00](https://www.youtube.com/watch?v=KYuDSUZ_8os&t=540s) — Considers evidence that smaller sellers are getting sales when deciding which listings to investigate.

Curated from DAVE | Amazon FBA's public work. Not affiliated with or endorsed by DAVE | Amazon FBA.
