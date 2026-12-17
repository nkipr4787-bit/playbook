---
name: price-b2b-leads-by-qualification-tier-and-calculate-your-advertising-margin
description: "Use this playbook to work through an existing B2B lead campaign or model a proposed one. Separate leads that meet the primary buyer’s requirements from those a secondary buyer might accept. Calculate how qualification rates and secondary sales affect the economics of the whole batch."
---

# Price B2B Leads by Qualification Tier and Calculate Your Advertising Margin

## Purpose

Help the user build a compact pricing worksheet for one B2B lead batch. Show what each qualified lead costs to acquire, how much rejected leads could recover and how much revenue remains after advertising spend.

## When to use

Use this when evaluating a pay-per-qualified-lead offer, reviewing a live campaign or deciding whether a second buyer could improve batch economics.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which B2B niche are you targeting, what is a typical customer deal worth annually, and who would buy your leads?
2. For one actual or planned batch, what are your advertising spend, raw lead count and currency?
3. What written criteria qualify a lead for your primary buyer, and how many leads or what percentage meet them?
4. What price will the primary buyer pay per qualified lead, and how many will they accept?
5. Do you have permission and a secondary buyer for rejected leads? If so, what are their criteria, price and purchase capacity?

## Branching plan based on answers

The branch rules and With the user: sections are this playbook’s own adaptations, not the creator’s claims.

- **Existing campaign:** Use recorded spend, qualification counts and actual purchases. Flag any missing sales data separately.
- **Planned campaign:** Use the user's estimates and label the worksheet as a forecast. If qualification is uncertain, compare two user-selected rates.
- **No confirmed primary buyer:** Draft a buyer qualification and pricing proposal. Keep revenue hypothetical until the buyer agrees to terms.
- **Confirmed secondary buyer and permitted sharing:** Model only eligible rejected leads within that buyer's purchase capacity. Show the additional revenue separately.
- **No secondary buyer or unclear sharing permission:** Set secondary sales to zero and produce a primary-only baseline with a separate optional resale scenario.
- **Missing spreadsheet or routing tools:** Build the worksheet and routing rules directly in chat using aggregate counts. Leave unknown inputs blank and show the corresponding formulas.

## Step-by-step actions

1. Select a specific B2B niche and secure buyers before generating leads [Source 1, 09:00]. Screen for an average annual deal of at least $10,000, identifiable job titles and recurring demand [Source 1, 11:30]. With the user: Write a one-line buyer profile and record whether the niche meets each screening criterion.
2. Favor buyers with established sales teams that can handle incoming leads [Source 1, 06:30]. Use pay-per-qualified-lead pricing, which the example business reports charging at $300–$800 depending on the niche [Source 1, 10:30]. With the user: Record the primary buyer's actual or proposed unit price, capacity and agreement status. Keep the reported range separate from the user's offer.
3. Record advertising spend and raw lead volume in a tracking sheet, as demonstrated with approximately $15,000 spent and 158 raw leads [Source 1, 01:00]. With the user: Create a batch summary showing currency, spend, raw lead count and raw cost per lead calculated as spend divided by raw leads.
4. Track the share of leads that qualify for the premium price. The example campaign qualified roughly 50% and sold qualified leads for $400 each [Source 1, 01:30]. With the user: Calculate qualified count, rejected count and qualified acquisition cost. Divide the entire advertising spend by the qualified count, then record how many qualified leads the primary buyer will actually purchase.
5. Account separately for rejected leads sold to another buyer. The Canadian insurance example reports about $30 per rejected lead, $94 per raw lead and $194 per qualified lead [Source 1, 02:00]. With the user: Calculate eligible secondary sales using the buyer's criteria and capacity. Build a table with one row per tier showing available leads, purchased leads, unit price, revenue and unsold leads.
6. Ask about company size, role or business need during qualification [Source 1, 16:00]. Agree on qualification criteria in writing, separate the two buyer destinations and use a webhook, Lead Prosper or GoHighLevel for real-time delivery [Source 1, 19:00]. With the user: Draft a routing table mapping each agreed answer pattern to the primary buyer, secondary buyer or an unassigned queue. Test it with a sample case for each destination.
7. Treat breaking even on the first order as a possible learning objective [Source 1, 22:00]. With the user: Add both tiers' revenue, subtract advertising spend and compare the result with the primary-only baseline. Divide combined revenue by raw lead count to find the break-even raw acquisition cost before other expenses. Present the completed worksheet and identify which assumptions most affect the result.

## Checks / done criteria

- The worksheet identifies the batch, currency and whether each input is observed, agreed or estimated.
- Qualified and rejected counts add up to the raw count. Purchased quantities respect buyer capacity, and no lead is counted in both tiers.
- Raw and qualified acquisition costs use the same advertising spend and their respective lead counts. Mark a cost as undefined when its denominator is zero.
- Each tier's revenue equals purchased quantity multiplied by its unit price. Combined revenue less advertising spend equals advertising contribution.
- The worksheet shows the primary-only contribution, the contribution with secondary sales and the break-even raw lead cost.
- The routing table identifies which leads can be shared with each buyer and holds any leads without a permitted destination.
- Advertising contribution excludes operating expenses, replacements and other costs. Actual demand and qualification rates can vary, and a positive contribution does not establish net profitability.

## Sources

1. [This is a $10,000,000 niche in 2027](https://www.youtube.com/watch?v=O363wBvD70c&t=60s)
   - [01:00](https://www.youtube.com/watch?v=O363wBvD70c&t=60s) — The campaign tracking example shows approximately $15,000 in advertising spend and 158 raw leads.
   - [01:30](https://www.youtube.com/watch?v=O363wBvD70c&t=90s) — Approximately half the campaign's leads qualified, and qualified leads sold for $400 each.
   - [02:00](https://www.youtube.com/watch?v=O363wBvD70c&t=120s) — The Canadian insurance campaign reports secondary sales at about $30 per lead, raw acquisition cost of $94 and qualified acquisition cost of $194.
   - [06:30](https://www.youtube.com/watch?v=O363wBvD70c&t=390s) — The presenter favors larger buyers with sales teams capable of converting leads.
   - [09:00](https://www.youtube.com/watch?v=O363wBvD70c&t=540s) — The business selects a specific B2B niche and signs buyers before generating leads.
   - [10:30](https://www.youtube.com/watch?v=O363wBvD70c&t=630s) — The presenter favors payment per qualified lead and reports prices of $300–$800 depending on the niche.
   - [11:30](https://www.youtube.com/watch?v=O363wBvD70c&t=690s) — Suggested niche criteria include annual deal values of at least $10,000, identifiable job titles and recurring demand.
   - [16:00](https://www.youtube.com/watch?v=O363wBvD70c&t=960s) — Suggested funnel qualification questions cover company size, role and business need.
   - [19:00](https://www.youtube.com/watch?v=O363wBvD70c&t=1140s) — The presenter defines qualification in writing, routes rejected leads to a different business and mentions webhooks, Lead Prosper and GoHighLevel for real-time delivery.
   - [22:00](https://www.youtube.com/watch?v=O363wBvD70c&t=1320s) — The presenter describes breaking even and learning about the niche as objectives for the first order.

Curated from Leadbase's public work. Not affiliated with or endorsed by Leadbase.
