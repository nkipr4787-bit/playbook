---
name: identify-unprofitable-china-imports-before-ordering
description: "Use this skill to assess a mixed-product shipment from China. Allocate shared freight across ordered units, account for the expenses of selling each product and check proposed prices against market research. Identify which products show projected losses and assess revised pricing."
---

# Identify Unprofitable China Imports Before Ordering

## Purpose

Check the financial implications of importing from China before placing the order. [Source 1, 00:00] Produce a per-SKU calculation of overall landed cost [Source 1, 09:00], unit landed cost [Source 1, 10:00], full product cost [Source 1, 12:30] and projected retail and wholesale profitability using market-informed prices. [Source 1, 13:00]

## When to use

- Use this for an import order with individual SKU quantities and supplier prices in yuan. [Source 1, 00:30]
- Have the supplier's purchase costs and applicable Chinese delivery charges available. [Source 1, 02:00] Use the conversion rate for the currency in which the business earns money. [Source 1, 03:30]
- Obtain the shipping agent's or delivery company's invoice or projected invoice. [Source 1, 06:00]
- Have the costs of preparing, storing and delivering the products available [Source 1, 12:30], along with market research on selling prices. [Source 1, 13:00]
- The demonstrated spreadsheet template contains built-in formulas. [Source 1, 07:00] The creator priced it at 5 pounds. [Source 1, 16:30]

## Intake questions

1. What are the SKUs, quantities ordered, purchase prices per unit in yuan and Chinese delivery charges to your shipping agent?
2. What is your selling currency, and how much is one yuan worth in that currency?
3. What is the actual or projected freight invoice for the entire shipment, and what customs, clearance and collection expenses apply to each SKU?
4. For each SKU, what are the per-unit packaging, labeling and storage costs, who pays for customer delivery, and how much does seller-funded delivery cost?
5. What are your proposed retail and wholesale prices for each SKU, and what selling prices and delivery offers have you found through market research?

## Branching plan based on answers

- If the supplier charges for delivery within China, include that charge in the supplier total. If delivery to the agent is free, use the free-delivery arrangement. Suppliers sometimes offer this discount depending on quantity. [Source 1, 02:00]
- If checking costs before receiving a freight invoice, request a projected invoice from the agent or delivery company. Otherwise, use the actual invoice amount. [Source 1, 06:00]
- If customs duty or clearance payments are required at the port or another location, include them. [Source 1, 08:00] If collecting the shipment incurs expenses such as car rental, include those expenses under miscellaneous costs. The demonstrated doorstep shipment incurred no additional collection expense. [Source 1, 08:30]
- If the customer pays for delivery, exclude that expense from the seller's cost. [Source 1, 11:30] If the seller offers free delivery, include the delivery expense in product cost. [Source 1, 12:00]
- If the selling currency differs from pounds, enter the relevant local conversion rate. [Source 1, 03:00] Change the spreadsheet's accounting currency symbol to match. [Source 1, 14:30]
- If adding more SKUs to the template, extend the existing formula cells down through the additional rows. [Source 1, 15:00]

## Step-by-step actions

1. Enter each SKU's ordered quantity and yuan purchase price per unit. The worked order contained five SKUs, with 100 units of the first SKU. [Source 1, 00:30] Establish each supplier purchase total including applicable local delivery to the agent. [Source 1, 02:00]
2. Enter the local-currency value of one yuan. The UK example used 0.11 pounds per yuan. [Source 1, 02:30] Multiply each supplier total by the conversion rate to obtain the purchase cost in the selling currency. [Source 1, 03:30]
3. Obtain the consolidated freight amount from the shipping agent or delivery company. [Source 1, 04:00] Agents may require payment before delivery or upon arrival. [Source 1, 04:30] Divide the invoice amount by the total units ordered across all boxes. The example used 200 pounds for five SKUs totaling 640 units. [Source 1, 05:30] In the template's freight calculation, change only the invoice amount and leave E20 and the existing formula intact. The creator reported 0.31 pounds per unit for the 640 items. [Source 1, 07:00]
4. Multiply the freight amount per unit by each SKU's ordered quantity. The first SKU's example used 0.31 multiplied by 100. [Source 1, 07:30] Add applicable customs duty and clearance costs [Source 1, 08:00] and any collection expenses. [Source 1, 08:30]
5. Add the converted supplier purchase total, allocated freight and other expenses incurred getting the SKU to its destination to obtain its overall landed cost. [Source 1, 09:00] The creator described the first SKU's total as over 141 pounds 36 pence and approximately 141 pounds. [Source 1, 09:30] Divide each SKU's overall landed cost by its ordered quantity to obtain unit landed cost. The example yielded 1 pound 41. [Source 1, 10:00]
6. Record the original price projections. The example paired a landed cost of 1 pound 41 with proposed selling prices of 3 pounds 89 and 3 pounds 32. [Source 1, 10:30] Account for mailing bags, boxes and tape as packaging expenses. The illustrative packaging cost was 0.5 pounds, or 50p. [Source 1, 11:00] The example also used 50p for labeling and 70p for storage. [Source 1, 11:30] Include seller-funded delivery where offered. [Source 1, 12:00]
7. Add unit landed cost, packaging, labeling, storage and applicable delivery expense to establish full unit product cost. Use that cost to calculate pricing and projected profits. [Source 1, 12:30] Assess retail and wholesale prices against researched market selling prices. The creator described the example's retail pricing as 2.7% and wholesale pricing as 2.35, with the choice depending on the seller and market research. [Source 1, 13:00]
8. Show projected profit per unit with conditional formatting that marks values above zero green and values below zero red. [Source 1, 00:00] Use the landed-cost chart alongside the profit indicators. [Source 1, 01:30] Compare the original projections with the results under the market-informed retail and wholesale pricing. [Source 1, 13:00]

## Checks / done criteria

- Check that the freight divisor represents the combined quantity of items across all boxes. The worked shipment contained 640 units across five SKUs. [Source 1, 05:30] Each SKU receives its unit freight amount multiplied by its own quantity. [Source 1, 07:30]
- Check profitability using full product cost, including the expenses of preparing, storing and delivering the item. [Source 1, 12:30] The original example appeared profitable when comparing landed cost with selling prices, yet only one profit indicator was green. [Source 1, 10:30]
- Check whether competing sellers offer free delivery. In the example, the seller matched competitors' free delivery offers on several products and incurred those costs. [Source 1, 12:00]
- Identify projected losses by red indicators below zero and projected profits by green indicators above zero. [Source 1, 00:00] Check whether market-informed retail and wholesale prices produce green indicators across the products, as they did in the revised example. [Source 1, 13:00] The creator reported that the revised projections showed no losses and exceeded the original profit projection. [Source 1, 13:30]
- When changing the template's currency display, select a cell and open Home → Number → More Number Formats → Accounting. [Source 1, 14:00] Choose the applicable currency symbol and extend the formatting down the cells. The creator used two decimal places and allowed increasing or decreasing them. [Source 1, 14:30]
- When extending the template, highlight the existing formula cells and drag them down to the last additional row. Select an extended cell to confirm the formula carried over automatically. [Source 1, 15:00]

## Sources

1. [China Import Cost Calculator Excel Template | How To Calculate Landed Cost & Profit Before Importing](https://www.youtube.com/watch?v=_yf4evM-mSE&t=0s)
   - [00:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=0s) — Check projected per-unit profitability before importing. Conditional formatting displays positive values in green and negative values in red.
   - [00:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=30s) — Most initial results were negative. The worked order had five SKUs, including 100 units of the first item, with purchase prices expressed in yuan.
   - [01:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=90s) — The chart displays landed costs and supplements the red and green profit indicators.
   - [02:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=120s) — Supplier purchase totals account for domestic delivery to the Chinese shipping agent. Suppliers sometimes waive delivery charges depending on order quantity.
   - [02:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=150s) — The UK example used a yuan-to-pound conversion of 0.11. The conversion can be expressed in another local currency.
   - [03:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=180s) — The spreadsheet's conversion input can be adjusted to the importer's currency.
   - [03:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=210s) — Multiplying the supplier total by the exchange rate gives the purchase cost in the currency in which the importer earns money.
   - [04:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=240s) — The shipping agent or delivery company receives the goods from manufacturers and issues the freight invoice.
   - [04:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=270s) — Some agents collect payment before arrival and others upon arrival. Freight is usually quoted as one delivery amount.
   - [05:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=330s) — The example divides a consolidated 200-pound freight charge for five SKUs by the 640 units ordered across all boxes.
   - [06:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=360s) — Use the actual freight invoice or request a projected invoice from the shipping agent or delivery company when estimating costs.
   - [07:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=420s) — Enter only the freight invoice amount in the demonstrated calculation, leaving E20 and the formulas unchanged. The creator reports a delivery allocation of 0.31 per item for 640 units.
   - [07:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=450s) — Allocate freight to each SKU by multiplying freight per unit by its quantity. The example multiplies 0.31 by 100.
   - [08:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=480s) — Include customs duty and clearance payments when required at the port or collection location.
   - [08:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=510s) — Miscellaneous expenses can include car rental for collection. The demonstrated doorstep delivery incurred no additional collection expense.
   - [09:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=540s) — Overall landed cost combines the manufacturer's purchase cost, freight and other expenses of getting the goods to the importer.
   - [09:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=570s) — The creator describes the first SKU's total inbound expenditure as over 141 pounds 36 pence and approximately 141 pounds.
   - [10:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=600s) — Divide the overall landed cost by ordered quantity to obtain the cost of one unit. The example gives 1 pound 41.
   - [10:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=630s) — The original projections paired a landed cost of 1 pound 41 with selling prices of 3 pounds 89 and 3 pounds 32. Only one profit indicator was green.
   - [11:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=660s) — Packaging includes materials such as mailing bags, boxes and tape. The illustrative cost was 0.5 pounds or 50p.
   - [11:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=690s) — The example includes 50p for labeling and 70p for storage. Customer-paid delivery creates no delivery expense for the seller.
   - [12:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=720s) — The seller offered free delivery on several products to match competitors. Seller-funded delivery must be included in product cost.
   - [12:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=750s) — Full product cost combines landed cost, packaging, labeling, storage and delivery and forms the basis for pricing and profit calculations.
   - [13:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=780s) — The creator describes retail pricing as 2.7% and wholesale pricing as 2.35 in the example. Pricing depends on the seller and researched market prices. Revised indicators were all green.
   - [13:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=810s) — The revised market-based projections showed no losses and greater profit than originally projected.
   - [14:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=840s) — To change the spreadsheet currency format, select a cell and navigate through Home, Number, More Number Formats and Accounting.
   - [14:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=870s) — Select the appropriate currency symbol and extend the format down the cells. The creator uses two decimal places, which can be adjusted.
   - [15:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=900s) — Dragging existing formula cells through new SKU rows copies the formulas automatically. Selecting a new cell reveals the copied formula.
   - [16:30](https://www.youtube.com/watch?v=_yf4evM-mSE&t=990s) — The creator recommends checking costs before committing financially and quotes a template price of 5 pounds.
   - [17:00](https://www.youtube.com/watch?v=_yf4evM-mSE&t=1020s) — The creator identifies the name Learn with Yudi.

Curated from LearnwithUD's public work. Not affiliated with or endorsed by LearnwithUD.
