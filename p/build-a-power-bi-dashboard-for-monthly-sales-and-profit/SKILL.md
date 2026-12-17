---
name: build-a-power-bi-dashboard-for-monthly-sales-and-profit
description: "Use this playbook to turn sales transactions and product records into an interactive Power BI report. Work with the user to map their columns, calculate discounted sales and profit, and verify the results against their data. The report measures profit percentage relative to buying value."
---

# Build a Power BI Dashboard for Monthly Sales and Profit

## Purpose

Help the user build and verify a Power BI dashboard that shows sales, quantity, profit and profit percentage for selected months and years. Calculate profit percentage using buying value as the denominator.

## When to use

Use this method when the user has dated sales transactions, product identifiers and the prices needed to calculate sales and costs. It also works as a guided build when the user operates Power BI themselves.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Can you share your sales and product worksheets or paste their column names and a few sample rows?
2. Which columns contain the transaction date, product ID, quantity sold, unit buying price and unit selling price? Is each product ID unique in the product table?
3. How are discounts recorded, and does the unit selling price already include them?
4. Which filters do you need beyond year and month, and are sales type and payment mode available?
5. Should the quantity card show all units sold or only units from the top products by sales value? If the latter, how many products?

## Branching plan based on answers

The branch rules and With the user: tasks are this playbook’s adaptations, not the creator’s claims.

- **Data access.** If Power BI and the files are accessible, build the report directly. Otherwise, use pasted headers and sample rows to produce a field map, tailored formulas, visual configuration and a worked validation example in chat.
- **Product records.** If product details are already present in the sales table, skip the merge. If product IDs repeat in the lookup table, identify the conflicting records and agree on the matching rule before merging.
- **Discounts.** For a fractional discount rate, calculate net unit price as `unit price × (1 − rate)`. Divide whole-number percentage rates by 100 first. For a per-unit discount amount, subtract it from unit price. Use an already discounted price directly. Ask for clarification if the discount applies to the entire transaction.
- **Filters.** Include year and month. Add the requested sales type and payment mode filters when their fields exist. List any missing fields separately.
- **Quantity scope.** For all units, leave the quantity card unrestricted by product ranking. For ranked products, use the user’s chosen product count and label the card with that scope.

## Step-by-step actions

1. Load the two required Excel worksheets into a blank Power BI report [Source 1, 00:30]. With the user: map the actual table and column names to the required sales and product fields.
2. In Power Query, derive day, year, month number and month name from the transaction date [Source 1, 01:00]. Shorten month names to their first three characters [Source 1, 01:30]. With the user: inspect a sample date and confirm that its derived fields match the intended calendar date.
3. Merge product details using product ID, exclude the duplicate ID from the expanded fields, and apply the changes [Source 1, 02:00]. With the user: select the product attributes to retain and compare transaction counts before and after the merge.
4. Create a buying-value column by multiplying quantity sold by unit buying price [Source 1, 02:30]. Calculate selling value as quantity sold multiplied by the discounted unit selling price [Source 1, 03:00]. With the user: write both calculated-column formulas using their field names and discount convention, then work through one transaction.
5. Create a profit measure by subtracting total buying value from total selling value [Source 1, 03:30]. Divide profit by total buying value and format the result as a percentage [Source 1, 04:00]. With the user: prepare the measures using their table names, label the percentage as profit on cost and agree on what to display when buying value is zero.
6. Create a year slicer [Source 1, 06:00], then add month and sales type slicers [Source 1, 06:30] and a payment mode slicer [Source 1, 07:00]. Sort the month-name column by month number [Source 1, 08:30]. With the user: configure the agreed filters and verify the displayed month sequence using their available dates.
7. Add a card for total selling value [Source 1, 09:00]. Duplicate it for quantity, profit and profit percentage, updating each field and heading [Source 1, 10:30]. For ranked quantity, add product ID to the visual filters [Source 1, 11:00] and apply a Top N filter based on total selling value [Source 1, 11:30]. With the user: set the chosen quantity scope, give each card a clear label and check its value for one selected month.
8. Build a stacked column chart using month name, total selling value and profit [Source 1, 12:30]. Add profit percentage to its tooltip [Source 1, 14:30]. With the user: select one year, compare the individual monthly sales and profit values with the cards, and explain that the combined stack height adds both measures together.

## Checks / done criteria

- Every required field is mapped, and any unresolved product matches are identified. The merge has not duplicated sales transactions.
- A sample transaction reproduces the expected buying value and discounted selling value.
- For a selected month and year, profit equals summed selling value minus summed buying value. Profit percentage equals that profit divided by summed buying value when the denominator is nonzero.
- Month labels appear in calendar order. Changing the selected period updates the relevant cards and chart.
- All four cards have clear labels and consistent formatting. The quantity card reflects the agreed product scope.
- The monthly chart exposes sales, profit and profit percentage on hover. Compare the individual values with the corresponding KPIs.
- Deliver the completed report when accessible. Otherwise, deliver the field map, tailored formulas, visual setup and worked example, clearly identifying which Power BI checks remain unverified.

## Sources

1. [Create a Interactive Power BI Dashboard in Just 20 Minutes! | Sales Dashboard in Power BI](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=30s)
   - [00:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=30s) — Starts a blank Power BI report and loads two Excel worksheets.
   - [01:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=60s) — Introduces day, year, month and month-name columns derived from the date in Power Query.
   - [01:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=90s) — Uses the first three characters of the month name for abbreviated labels.
   - [02:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=120s) — Merges product information by product ID, excludes the repeated ID and applies the changes.
   - [02:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=150s) — Calculates buying value from sold quantity and unit buying price.
   - [03:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=180s) — Calculates selling value from sold quantity and the unit selling price after discount.
   - [03:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=210s) — Defines profit as total selling value less total buying value.
   - [04:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=240s) — Divides profit by total buying value and formats the measure as a percentage.
   - [06:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=360s) — Creates a slicer using the year field.
   - [06:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=390s) — Duplicates the slicer for month and sales type.
   - [07:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=420s) — Adds payment mode as another slicer.
   - [08:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=510s) — Sorts month names by month number to display calendar order.
   - [09:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=540s) — Creates a card visual for total selling value.
   - [10:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=630s) — Copies the sales card for quantity, profit and profit percentage and updates the fields and labels.
   - [11:00](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=660s) — Adds product ID to the quantity card’s visual-level filters.
   - [11:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=690s) — Applies a Top N filter ranked by total selling value.
   - [12:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=750s) — Builds a stacked column chart with month name, total selling value and profit.
   - [14:30](https://www.youtube.com/watch?v=i2EN4AdrzLw&t=870s) — Adds profit percentage to the tooltip alongside sales and profit.

Curated from Vedakarna's public work. Not affiliated with or endorsed by Vedakarna.
