---
name: reconcile-monthly-sales-tax-and-track-nexus-across-us-states
description: "Use this playbook to work through a monthly sales tax close with a chat agent. Separate marketplace and direct sales, reconcile collections and payments, and investigate unexplained balances. Finish by tracing one state's filed return back to its transactions and accounting records."
---

# Reconcile Monthly Sales Tax and Track Nexus Across US States

## Purpose

Guide the user through one monthly US sales tax close. Produce compact, reusable schedules showing where obligations need review, how sales and tax reconcile, what remains payable and whether a filed return can be reproduced.

## When to use

Use this during month-end bookkeeping for a business selling across US states through direct channels, marketplaces or both. It also works when investigating an unexplained sales tax payable balance or preparing records for a tax professional.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which month are we closing, which US states have sales or registrations, and where do you have employees, inventory, offices or warehouses?
2. Which direct stores, marketplaces and payment processors do you use, and what transaction, settlement and bank records can you share?
3. What current state nexus rules, measurement periods, marketplace inclusion rules and internal alert levels have you verified?
4. For each state, what are the opening sales tax payable balance, company-responsible collections, payments, documented adjustments and closing ledger balance?
5. What filing frequencies, due dates, preparers, reviewers, filed returns and payment confirmations are available, and which state should we verify this month?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook's adaptations, not the creator's claims.

- **Physical activity exists.** Flag the state for a physical nexus review independently of its economic threshold percentage.
- **Economic rules are verified.** Calculate progress using the applicable sales definition and measurement period. Apply the user's internal alert or offer the illustrative 80% review trigger. If rules are unavailable, mark the calculation pending verification.
- **Marketplace responsibility is confirmed.** Show marketplace activity separately and exclude facilitator-remitted tax from company payable. If responsibility is unclear, isolate the affected amounts for review.
- **Records are incomplete.** Prepare provisional schedules with missing inputs clearly marked. If file, spreadsheet or browsing tools are unavailable, request pasted figures and verified rule excerpts, then calculate and return Markdown tables in chat.
- **A filed return and payment are available.** Complete the selected state's full verification. Otherwise, produce a partial trace and identify the missing documents.

## Step-by-step actions

1. List selling and registered states [Source 1, 12:30]. Assess physical activity and state-specific economic thresholds separately [Source 1, 02:00]. Track marketplace responsibility independently and verify current rules [Source 1, 02:30]. With the user: Build a nexus table with state, registration, physical activity, economic test, measurement period, qualifying activity and marketplace treatment.
2. Treat monitoring percentages as internal indicators [Source 1, 03:00]. Use the illustrative 80% alert to review the applicable rule, marketplace inclusion, lookback period and possible registration [Source 1, 03:30]. With the user: Calculate progress against each verified numerical threshold, record the chosen alert level and identify states requiring review without declaring a legal obligation from the percentage alone.
3. Separate direct taxable, exempt or nontaxable, and marketplace sales [Source 1, 04:00]. Preserve tax-relevant refunds, discounts, shipping, credits and exemptions [Source 1, 04:30]. Keep marketplace-collected tax out of company payable where the marketplace bears responsibility [Source 1, 05:30]. With the user: Create a state-by-channel sales table with separate tax responsibility columns. Check the split against the worked example of $115,000 net sales comprising $35,000 marketplace and $80,000 direct sales [Source 1, 05:00].
4. Reconcile transaction-level sales to the books, prepare the sales tax report, then separately reconcile processor settlements and bank deposits [Source 1, 06:30]. Account for processing fees, reserves, chargebacks and timing differences when explaining deposits [Source 1, 06:00]. With the user: Produce separate sales-to-books and settlement-to-bank comparisons showing reported amounts, recorded amounts, supported differences and unexplained variances.
5. Start with opening payable, add company-responsible tax collected and subtract payments to state authorities [Source 1, 07:00]. Consider valid adjustments and timing, then investigate discrepancies without forcing a journal entry [Source 1, 07:30]. With the user: Build a state schedule calculating expected closing payable as opening balance plus collections minus payments plus signed documented adjustments. Compare ledger minus expected balance and investigate missing payments, duplicates and marketplace tax. The worked example starts with $8,000, adds $12,000 and subtracts $10,500 [Source 1, 07:00], yielding $9,500 expected against $20,000 recorded [Source 1, 07:30].
6. Record registration status, filing frequency, due date, preparer and reviewer by state [Source 1, 08:00]. Add return status, payment status and confirmation number [Source 1, 08:30]. With the user: Populate a filing calendar for the reporting period, identify outstanding items and assign each unresolved item to an agreed owner.
7. Gather state sales, tax collections, exemptions, marketplace sales, refunds, credits and relevant shipping treatment [Source 1, 09:00]. Select one state each month and trace the sales report through the return and payment back to the liability account [Source 1, 09:30]. With the user: Create an evidence index containing document references, amounts and reconciliation results for each link. Record the selected state and any missing evidence so another reviewer can repeat the check.
8. Compare accounting records with filed returns and check that filing periods are complete and payments reduce the liability [Source 2, 06:30]. Investigate unexplained negative balances, unsupported exemptions, marketplace sales included in direct filings and tax payments recorded as expenses [Source 1, 11:00]. With the user: Deliver the completed schedules alongside a short exception list with state, period, amount, issue, supporting evidence and next action.

## Checks / done criteria

- Every selling or registered state appears in the tracker. Physical activity, economic exposure and marketplace responsibility have separate review fields.
- Each calculated nexus percentage has a documented threshold, measurement period and sales definition. Unverified rules remain visibly pending.
- Channel totals reconcile to transaction records and the books, or the remaining differences are quantified. Processor and bank differences have their own reconciliation.
- Each state's expected closing payable can be recalculated from its inputs. In the worked example, the ledger exceeds expected payable by $10,500.
- Every registered state has a filing calendar entry with known deadlines, responsibilities and filing or payment evidence. Missing details are identified.
- One selected state's return can be traced to sales, payment and ledger records, or its verification is explicitly marked incomplete.
- Present unresolved balances and missing documents separately from completed checks. Never manufacture an adjustment to close a difference.
- State rules can change. Confirm uncertain registration, collection and filing obligations with current state guidance or a qualified tax professional before acting.

## Sources

1. [How to Control Multi-State Sales Tax Books in 2026 (Nexus, Filing & Reconciliation)](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=120s)
   - [02:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=120s) — Physical activity can establish nexus, while economic nexus depends on state-specific thresholds and measurement rules.
   - [02:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=150s) — Marketplace facilitators may assume collection and remittance duties. Monitor responsibility separately and verify current rules.
   - [03:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=180s) — The example uses internal monitoring percentages of 82%, 54% and 31%, which are not legal thresholds.
   - [03:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=210s) — An illustrative 80% alert prompts review of state rules, marketplace inclusion, lookback periods and potential registration.
   - [04:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=240s) — Distinguish direct taxable, exempt or nontaxable, and marketplace revenue, with identifiable state liabilities.
   - [04:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=270s) — Keep refunds, discounts, shipping, credits and exemptions identifiable when they affect tax.
   - [05:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=300s) — The example splits $115,000 in net sales into $35,000 marketplace and $80,000 direct sales.
   - [05:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=330s) — Separating channels prevents marketplace-collected tax from overstating company payable.
   - [06:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=360s) — Processing fees, reserves, chargebacks and timing can explain why deposits fall below net sales.
   - [06:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=390s) — Reconcile transaction sales with accounting records before preparing the tax report, then reconcile settlements and deposits separately.
   - [07:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=420s) — The liability example uses $8,000 opening payable, $12,000 company-responsible collections and $10,500 paid.
   - [07:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=450s) — Expected payable is $9,500 subject to adjustments and timing. A $20,000 ledger balance warrants investigation instead of a forced entry.
   - [08:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=480s) — The filing tracker includes registration status, filing frequency, due date, preparer and reviewer.
   - [08:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=510s) — Track return status, payment status and confirmation number.
   - [09:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=540s) — Supporting records include state sales, collections, exemptions, marketplace activity, refunds, credits and applicable shipping treatment.
   - [09:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=570s) — Choose one state monthly and trace sales through the return and payment to the liability account, retaining supporting evidence.
   - [11:00](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=660s) — Warning signs include unexplained negative liabilities, marketplace sales in direct filings, missing exemption certificates and payments charged to expense.
   - [12:30](https://www.youtube.com/watch?v=h4uOZr5Ed-I&t=750s) — List states with sales and registrations, reconcile channels separately and review nexus and payable monthly.
2. [Complete Year-End Financial Checklist for QuickBooks](https://www.youtube.com/watch?v=9l-l1VWc5Mw&t=390s)
   - [06:30](https://www.youtube.com/watch?v=9l-l1VWc5Mw&t=390s) — Compare accounting records against filed returns, check filing completeness and verify that payments were applied to liabilities.

Curated from OBG Outsourcing's public work. Not affiliated with or endorsed by OBG Outsourcing.
