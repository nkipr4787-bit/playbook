---
name: build-a-ranked-ebay-clothing-buy-list-for-quick-flips
description: "Use this playbook while thrifting or evaluating a batch of secondhand clothing. Work with the user to compare recent eBay sales against current competition, identify promising garment variations and set prices that leave room for profit. The method favors faster turnover while accounting for limited sales data and changing demand."
---

# Build a Ranked eBay Clothing Buy List for Quick Flips

## Purpose

Help the user decide which secondhand garments to buy and how to price them on eBay. Produce a ranked list using item-specific demand, current competition and the user's profit requirements.

## When to use

Use this when the user is evaluating clothing at a thrift store, reviewing a potential inventory purchase or deciding how to price recently acquired garments.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which garments are you considering, and what are their brands, models, sizes, fabrics, distinctive features and condition?
2. What does each item cost, and which eBay marketplace and currency are you using?
3. What are your estimated selling fees, shipping and other costs per item, and what minimum net profit makes the work worthwhile?
4. How quickly do you want to sell, and are you willing to hold an item longer for a higher price?
5. Do you have current comparable active counts, 90-day sold counts and asking and sold prices, or should we research them together?

## Branching plan based on answers

The branch rules and With the user: sections are this playbook's adaptations, not the creator's claims.

- **Research access:** If eBay research is available, collect current comparisons directly. Otherwise, give the user item-specific search terms and ask them to paste the matching counts and prices. Leave unavailable figures pending.
- **Demand:** Prioritize items at or above 100% sell-through. Consider those above 70% but below 100% when their economics work. For weaker results, investigate distinctive variations and absolute sales volume before recommending a pass.
- **Limited evidence:** If there are no active listings, mark the ratio undefined. If counts are sparse or the sales window covers an unrepresentative season, flag the item for review and show the raw evidence.
- **Turnover preference:** For faster turnover, propose a price near the lower end of comparable active listings. For a user willing to wait, add a higher alternative supported by comparable sales and show the potential difference in profit.
- **Profit requirement:** If the competitive price fails the user's minimum, calculate the maximum acceptable purchase cost and recommend negotiating or passing. If costs are unknown, show the outstanding inputs before making a firm buy recommendation.

## Step-by-step actions

1. Research the specific garment category within its brand. Tommy Bahama historically showed 31% sell-through overall [Source 1, 01:30], while its jeans reached 121% [Source 1, 03:00]. With the user: Build a search for each candidate using the brand, garment type and model, and record the exact search terms.
2. Check whether size or distinctive decoration changes the comparison, as illustrated by 5XL silk Hawaiian shirts and novelty back embroidery [Source 1, 02:30]. With the user: Inspect the garment details and run a narrower search for meaningful features, keeping its results separate from the broader category.
3. Compare current active eBay listings with comparable items sold over the previous 90 days [Source 2, 01:00], using pre-owned condition for secondhand research [Source 1, 01:30]. With the user: Apply matching search terms and condition to both sets, then record active counts, sold counts and relevant prices in the same currency.
4. Calculate sell-through as sold listings divided by active listings times 100, favoring 100% or higher and considering figures above 70% [Source 1, 01:30]. With the user: Show the arithmetic for each item, retain both counts and assign a preliminary demand priority. A historical three-to-one sold-to-active ratio for men's Levi's 560 jeans illustrates a 300% result [Source 2, 05:30].
5. Examine absolute sales volume alongside the percentage [Source 3, 05:30]. Check for sparse evidence, such as the Eton polo result based on two sales and three active listings [Source 1, 08:00], and consider whether a winter sales window understates demand for summer clothing [Source 1, 03:30]. With the user: Flag fragile comparisons, identify any high-volume exceptions and explain which items need more evidence before purchase.
6. Set aside previous brand-based price expectations and research the relevant keywords [Source 4, 08:00]. Locate the lower end of comparable active listings, as demonstrated by decorative Robert Graham shirts available around $25 [Source 4, 06:00]. With the user: Compare the lower-priced matching listings with recent sold prices and propose a competitive asking price for each viable item.
7. Weigh the purchase cost against an acceptable selling price, as in the $7 Robert Graham shirt considered worthwhile at $25 [Source 4, 06:30] and subsequently listed at $25 [Source 4, 07:00]. With the user: Subtract purchase cost, estimated fees, seller-paid shipping and other expenses from the proposed sale price. Return a ranked table with item, sold/active counts, sell-through, purchase cost, proposed asking price, estimated net profit, decision and a brief reason. Put the strongest qualifying buys first, followed by review items and passes.

## Checks / done criteria

- Every researched item has matching comparison criteria, raw counts and a reproducible percentage or an explanation of why it cannot be calculated.
- Historical examples are clearly distinguished from current marketplace evidence.
- Each proposed listing price has comparable market support, and each buy meets the user's stated minimum estimated profit.
- The table identifies missing data, seasonal concerns and small samples. Each review item has a specific next research action.
- Sell-through is a demand indicator, not an individual item's probability of selling. Inventory can remain unsold, and neither profit nor turnaround is guaranteed. Account for the work of sourcing, listing and shipping when assessing the return.

## Sources

1. [The Most Overrated Men's Clothing Brands To Resell On Ebay and Poshmark](https://www.youtube.com/watch?v=7zCMUphvI8U&t=90s)
   - [01:30](https://www.youtube.com/watch?v=7zCMUphvI8U&t=90s) — Pre-owned eBay sell-through is calculated as sold divided by active times 100. The preferred level is at least 100%, with results above 70% also considered. Tommy Bahama measured 31% overall.
   - [02:30](https://www.youtube.com/watch?v=7zCMUphvI8U&t=150s) — A 5XL silk Hawaiian shirt or one with unusual embroidery may merit separate consideration despite weak category results.
   - [03:00](https://www.youtube.com/watch?v=7zCMUphvI8U&t=180s) — Specific Tommy Bahama pieces vary in demand, and the jeans category measured 121% sell-through.
   - [03:30](https://www.youtube.com/watch?v=7zCMUphvI8U&t=210s) — The preceding 90 days covered winter, which could affect the interpretation of demand for spring and summer clothing.
   - [08:00](https://www.youtube.com/watch?v=7zCMUphvI8U&t=480s) — Eton polo shirts had approximately 66% sell-through based on just two sold and three active listings.
2. [The 20 Best Men's Clothing Brands To Resell On Ebay and Poshmark in 2021](https://www.youtube.com/watch?v=CNUURaowTTQ&t=60s)
   - [01:00](https://www.youtube.com/watch?v=CNUURaowTTQ&t=60s) — Compare current active eBay listings with comparable items sold during the previous 90 days.
   - [05:30](https://www.youtube.com/watch?v=CNUURaowTTQ&t=330s) — Men's Levi's 560 jeans historically had about three sold listings for every active listing.
3. [Men's Jeans That Sell Quickly On Ebay and Poshmark \[HAUL\]](https://www.youtube.com/watch?v=R8oOQK24K1k&t=330s)
   - [05:30](https://www.youtube.com/watch?v=R8oOQK24K1k&t=330s) — Large absolute sales volume can partly compensate for a lower sell-through percentage in common Levi's categories.
4. [Quick Flipping Is Easy, Once You Stop Making It Hard](https://www.youtube.com/watch?v=-qSTnzrDmYQ&t=360s)
   - [06:00](https://www.youtube.com/watch?v=-qSTnzrDmYQ&t=360s) — Numerous decorative Robert Graham shirts in desirable sizes were available from around $25, reducing the appeal of higher-priced alternatives.
   - [06:30](https://www.youtube.com/watch?v=-qSTnzrDmYQ&t=390s) — A $25 selling price was considered acceptable for a Robert Graham shirt purchased for $7.
   - [07:00](https://www.youtube.com/watch?v=-qSTnzrDmYQ&t=420s) — The shirt was listed at $25 despite the seller's attachment to the brand's historical value.
   - [08:00](https://www.youtube.com/watch?v=-qSTnzrDmYQ&t=480s) — Set aside brand associations, research relevant keywords and price the garment competitively.

Curated from Thrift A Life's public work. Not affiliated with or endorsed by Thrift A Life.
