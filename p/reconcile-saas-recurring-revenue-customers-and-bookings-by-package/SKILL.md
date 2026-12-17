---
name: reconcile-saas-recurring-revenue-customers-and-bookings-by-package
description: "Use this skill to reconcile monthly and annual subscription activity across Basic, Premium and Pro packages. It separates the revenue and customer effects of package switches, accounts for expansion at product launch and tracks annual bookings through renewal."
---

# Reconcile SaaS recurring revenue, customers and bookings by package

## Purpose

Produce a monthly summary of the revenue and customer waterfalls from the monthly and annual calculation sheets. [Source 1, 00:00] Show recurring revenue and new customers by package [Source 1, 01:00], bookings by package [Source 1, 10:00] and consolidated customer counts [Source 1, 08:00] and bookings. [Source 1, 10:00] Trace the results through the KPIs and summaries to understand the underlying assumptions. [Source 1, 10:30] [Source 1, 11:00]

## When to use

- Use the model's monthly and annual revenue calculation sheets [Source 1, 00:00] covering Basic, Premium and Pro. [Source 1, 03:00]
- Use actual P&L figures for existing clients [Source 1, 03:30] and forecast customer movements for subsequent months. [Source 1, 07:30]
- Use the expansion revenue sheet for additional modules or seats. [Source 1, 04:30]
- Use the adjustable upfront purchase period for annual subscriptions to determine renewal timing. [Source 1, 08:00]

## Intake questions

1. What existing customer counts and recurring revenue does your actual P&L show for Basic, Premium and Pro, split between monthly and annual subscriptions?
2. What monthly additions, new MRR, customer churn and revenue churn do you forecast by package and subscription type, and which assumptions change over time?
3. What customer counts and revenue amounts move between each pair of packages each month?
4. Do you calculate expansion through additional modules or seats, and what expansion figures, product launch dates and adoption percentages apply?
5. How many months do annual customers purchase upfront, and what are their booking dates, booking values, renewal dates and expected renewal, departure, package change and expansion figures?

## Branching plan based on answers

- If calculating the first month, include existing clients from P&L actuals in the initial new MRR line. [Source 1, 03:30] Use actual customer figures initially and forecast movements from the next month. [Source 1, 07:30]
- If assumptions change over time, examine how new-customer figures differ from the weighted average for previous customers. [Source 1, 02:00]
- If expansion comes from additional modules, use the module calculation. [Source 1, 04:30] If it comes from additional seats, use the seat calculation. [Source 1, 04:30]
- If a new module launches, apply the assumed adoption percentage to all customers at launch. [Source 1, 05:00] In the next month, limit the upgrade opportunity to newly added customers. [Source 1, 05:30]
- If annual customers purchase 12 months upfront, renewal activity begins after 12 months under that adjustable assumption. [Source 1, 08:00] At renewal, account for customers renewing, leaving, changing packages or purchasing expansion. [Source 1, 08:30]
- If existing annual customers adopt newly launched products before renewal, include the additional expansion revenue without applying the usual 12-month upfront booking treatment. [Source 1, 09:30]
- If subscriptions are monthly, mark the renewals line N/A because customers effectively renew every month. [Source 1, 10:00]

## Step-by-step actions

1. Build the KPI summary with annual recurring revenue (ARR) equal to 12 times monthly recurring revenue (MRR). [Source 1, 00:30] Use new annual customer bookings for the applicable KPI calculations. [Source 1, 01:30] When assumptions change, compare new-customer figures with the weighted average for previous customers. [Source 1, 02:00] Show customer churn [Source 1, 02:00] alongside MRR churn in dollars and bookings churn. [Source 1, 02:30]
2. Begin the monthly Basic waterfall with opening MRR and populate the initial new MRR line mainly with existing clients from P&L actuals. [Source 1, 03:30] Add new MRR and deduct churn. [Source 1, 04:00] The second-month example [Source 1, 03:30] adds 500 bucks and deducts $21 of churn, around two-ish percent. [Source 1, 04:00] Add downgrades from Premium and Pro [Source 1, 04:00] and deduct upgrades from Basic to Premium and Pro. [Source 1, 04:30]
3. Pull expansion revenue from the module or seat calculation. [Source 1, 04:30] In the demonstrated module calculation, apply the adoption percentage to the full customer base at launch, with expansion of 207 versus 60 in the comparison month. [Source 1, 05:00] In the next month, apply the upgrade opportunity only to new customers. [Source 1, 05:30] Combine opening MRR, new MRR, churn and package movements [Source 1, 05:30] and add expansion to obtain closing MRR. [Source 1, 06:00] Carry closing MRR into the next opening balance. [Source 1, 06:00]
4. For Premium, add upgrades from Basic and downgrades from Pro, then deduct upgrades to Pro and downgrades to Basic. [Source 1, 06:00] For Pro, add transfers from Basic and Premium and deduct transfers to Basic and Premium. [Source 1, 06:30] Consolidate the three packages by summing new MRR and churn, including the net revenue effect of package switches and adding expansion [Source 1, 06:30] to obtain closing MRR. [Source 1, 07:00]
5. Repeat the opening-to-closing waterfall using the annual subscription calculations, including churn, upgrades and downgrades. [Source 1, 07:00] Convert annual calculations to monthly amounts before adding them to monthly subscription MRR. [Source 1, 03:00] Combine the corresponding monthly and annual amounts for each package. [Source 1, 07:00] [Source 1, 07:30]
6. Build the monthly customer waterfall from first-month P&L actuals, followed by forecast additions, churn, upgrades and downgrades. [Source 1, 07:30] For consolidated customer movements, add new customers and deduct churn because internal package switches cancel out. [Source 1, 07:30] Repeat for annual customers and combine both subscription groups to produce monthly customer counts by package and overall. [Source 1, 08:00]
7. Record the 12-month value of annual customers upfront in bookings. [Source 1, 01:00] Use the adjustable purchase period to determine when renewal activity begins. [Source 1, 08:00] In the example, renewal activity recurs every 12 months. [Source 1, 08:30] At each renewal, account for renewals, departures, upgrades, downgrades and expansion purchases. [Source 1, 08:30] Combine renewal activity, churn, package switches and incremental revenue. [Source 1, 09:00] Include earlier expansion from existing customers adopting newly launched products without applying the typical 12-month upfront booking treatment. [Source 1, 09:30]
8. Arrange monthly bookings in the annual bookings format using the monthly MRR calculation. [Source 1, 09:30] Mark renewals N/A and account for churn, package switches and expansion through month-end for each of the three packages. [Source 1, 10:00] Add monthly and annual bookings to obtain total bookings. [Source 1, 10:00]

## Checks / done criteria

- Confirm that closing MRR carries into the following opening balance. [Source 1, 06:00]
- Check that consolidated MRR retains the net revenue effect of package switches [Source 1, 06:30] while internal transfers cancel in the consolidated customer count. [Source 1, 07:30]
- Confirm that total MRR combines monthly subscriptions with annual subscriptions expressed monthly. [Source 1, 03:00] Confirm that monthly and annual customer counts combine by package and overall. [Source 1, 08:00]
- When assumptions change over time, inspect differences between new-customer figures and the weighted average for previous customers. [Source 1, 02:00]
- In the module example, launch-month adoption applies to all customers. [Source 1, 05:00] Expansion is largest at launch, falls when only new customers have the upgrade opportunity the next month and subsequently depends on customer numbers. [Source 1, 05:30]
- Under the 12-month upfront assumption, renewal activity begins after 12 months. [Source 1, 08:00] Bookings churn tends to concentrate around the renewal period. [Source 1, 02:30] Expansion can appear earlier when existing customers adopt new products. [Source 1, 09:30]
- Confirm that total bookings combine monthly and annual bookings across the three packages. [Source 1, 10:00] Review the underlying figures for logical consistency and trace the results through the KPIs and summaries. [Source 1, 10:30]

## Sources

1. [MRR Summary for SaaS Fundraising Excel Template | 50Folds](https://www.youtube.com/watch?v=JykSHWjE5DI&t=0s)
   - [00:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=0s) — The summary presents waterfall outputs from separate monthly and annual revenue calculation sheets.
   - [00:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=30s) — The KPI summary calculates ARR as 12 times MRR.
   - [01:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=60s) — The summary shows MRR, new MRR and new customers by package. Annual bookings include the 12-month customer value upfront.
   - [01:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=90s) — MRR represents monthly recurring amounts. New annual customer bookings feed some KPIs. The example shows a Basic new-customer figure of 65 and relatively stable figures across packages.
   - [02:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=120s) — Changing assumptions can cause new-customer figures to diverge from the weighted average for previous customers. The summary also tracks departing customers, whose count increases as the customer base grows in the example.
   - [02:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=150s) — The summary includes MRR churn in dollars and bookings churn, which tends to concentrate around renewal under the 12-month assumption.
   - [03:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=180s) — Annual calculations are expressed monthly and added to monthly subscription MRR across Basic, Premium and Pro.
   - [03:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=210s) — The waterfall begins with opening MRR. Existing clients from P&L actuals account for much of the initial new MRR line before the second-month example.
   - [04:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=240s) — The example adds 500 bucks of new MRR and subtracts $21 of churn, around two-ish percent. Basic gains downgrades from Premium and Pro.
   - [04:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=270s) — Basic loses upgrades to Premium and Pro. The expansion sheet calculates additional modules or seats, with modules demonstrated.
   - [05:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=300s) — The module example compares expansion of 207 versus 60 and applies the launch adoption percentage to all customers.
   - [05:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=330s) — Only new customers have the upgrade opportunity the following month. Expansion peaks at launch and subsequently depends on customer numbers. Closing MRR incorporates opening MRR, additions, churn and transfers.
   - [06:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=360s) — Expansion completes closing MRR, which carries into the next opening balance. Premium gains upgrades from Basic and downgrades from Pro and loses transfers to both packages.
   - [06:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=390s) — Pro gains and loses transfers to Basic and Premium. Consolidation across the three packages includes new MRR, churn, net transfer revenue and expansion.
   - [07:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=420s) — The annual waterfall repeats the opening-to-closing calculation with annual figures. The package total combines monthly and annual amounts.
   - [07:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=450s) — Customer counts start from P&L actuals and continue with forecast movements. Internal package switches cancel in consolidated customer movements, leaving additions less churn.
   - [08:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=480s) — Monthly and annual customer counts combine by package and overall. The adjustable 12-month upfront purchase assumption delays renewal activity for 12 months.
   - [08:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=510s) — Renewals recur every 12 months in the example. Customers may renew, leave, switch packages or purchase expansion.
   - [09:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=540s) — The calculation combines renewal activity, churn, switches and incremental revenue. Existing customers can adopt expansion before renewal.
   - [09:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=570s) — Early product-launch expansion adds revenue without the typical 12-month upfront treatment. Monthly bookings reuse MRR calculations in the annual bookings format.
   - [10:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=600s) — Monthly renewals are implicit and shown as N/A. Churn, switches and expansion are calculated for each of the three packages, then monthly and annual bookings are combined.
   - [10:30](https://www.youtube.com/watch?v=JykSHWjE5DI&t=630s) — Review the underlying figures for logical consistency and follow the results through the KPI and summary outputs.
   - [11:00](https://www.youtube.com/watch?v=JykSHWjE5DI&t=660s) — Reviewing the model helps explain its underlying assumptions.

Curated from 50Folds's public work. Not affiliated with or endorsed by 50Folds.
