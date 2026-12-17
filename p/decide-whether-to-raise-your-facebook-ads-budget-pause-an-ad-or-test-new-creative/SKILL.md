---
name: decide-whether-to-raise-your-facebook-ads-budget-pause-an-ad-or-test-new-creative
description: "Use this playbook with a Facebook Ads campaign export to determine whether you have enough room to increase spending. If you cannot scale yet, it helps you identify an ad to pause or build a targeted creative experiment. The result is a compact decision sheet with a measurable condition for reviewing the decision."
---

# Decide Whether to Raise Your Facebook Ads Budget, Pause an Ad, or Test New Creative

## Purpose

Help the user choose one next move for a Facebook Ads campaign. Produce a short decision sheet showing CPA headroom, the recommended change, the evidence behind it and the condition for reconsidering it.

## When to use

Use this when a campaign is ready for more spending, loses efficiency after budget increases or struggles to meet its acquisition target. Work on one campaign at a time.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What are you selling, what counts as an acquisition, and what is the maximum CPA your business can accept?
2. What are your current daily budget, spending limit, trailing seven-day spend and acquisition count? How stable has your acquisition volume been?
3. Can you share the last 30 days of weekly campaign results, including budget changes, CPA, CPM and frequency?
4. Can you provide ad-level spend, acquisitions, CPA, average order value, CPM and daily frequency, along with matching campaign totals and averages?
5. What creative assets and customer objections can we use, and can your budget support a second ad set through its learning phase?

## Branching plan based on answers

The branch rules and With the user: sections are this playbook's adaptations, not the creator's claims.

- **Enough headroom.** Calculate a conditional budget increase within the user's spending limit. Return the proposed daily budget and its eligibility rule. Stop before recommending ad removals or creative changes.
- **Insufficient headroom and an eligible ad.** Return one pause candidate, its spend share, its relative performance and a review date. Defer creative testing.
- **Insufficient headroom and no eligible ad.** Diagnose the funnel constraint and prepare two variations of one creative concept. Use the existing ad set if the user cannot support another through learning.
- **Missing or unstable data.** Identify which decision remains uncertain and request the missing figures. Avoid recommending automated increases when acquisition volume makes the seven-day CPA unreliable.
- **No file or advertising tools.** Ask the user to paste campaign totals and ad rows into chat. Calculate from those figures and provide a manual change sheet. Leave execution to the user unless separately authorized and equipped to make changes.

## Step-by-step actions

1. Review the previous 30 days by week, looking for performance declines and recoveries after budget increases [Source 1, 01:00]. With the user: build a small before-and-after table showing budget, CPA, CPM and frequency, and mark whether efficiency recovered.
2. Compare the maximum acceptable CPA with the trailing seven-day CPA [Source 1, 03:00] and calculate the gap between them [Source 1, 03:30]. With the user: divide seven-day spend by acquisitions, subtract that CPA from the target and express the gap in currency and as a percentage of the target. Flag zero acquisitions as an undefined CPA.
3. Consider increasing the budget first when headroom permits [Source 1, 05:30]. Limit the increase to half the available headroom [Source 1, 09:00], as illustrated by a 5% increase when seven-day CPA is $45 or less against a $50 target [Source 1, 14:00]. With the user: calculate the proposed daily budget using at most half the positive percentage gap, respect the spending limit and check whether unchanged conversion volume would still leave an acceptable CPA.
4. For conditional scaling, schedule checks two or three times weekly, such as Monday, Wednesday and Friday [Source 1, 14:30], and require enough transactions for a reasonably stable seven-day average [Source 1, 15:00]. With the user: write the budget eligibility rule and review schedule if the increase qualifies. Otherwise, continue to the ad review.
5. Sort ads by spend and screen for ads consuming at least 10% and no more than 40% of the budget [Source 1, 20:00]. Look for above-average CPA and below-average gross profit per transaction [Source 1, 20:30], using the video's calculation of average order value minus CPA [Source 1, 18:30]. With the user: calculate each ad's spend share and this simplified profit proxy, compare both performance measures with campaign averages and highlight qualifying rows.
6. Pause the highest-spending inadequate ad below 40% of spend [Source 1, 06:30] and reconsider removal after three days if sufficient headroom has not returned [Source 1, 20:30]. With the user: select one qualifying ad, explain its impact and record the review date. Flag an ad exactly at 40% for discussion because the source gives different boundary wording. If no ad qualifies, proceed to diagnosis.
7. Compare each ad's daily frequency with the campaign's daily baseline to identify its relative funnel position [Source 1, 17:00]. Allow for weaker acquisition efficiency when frequency and CPM are both below average, while expecting better CPA when both are above average [Source 1, 18:00]. Use lower-funnel creative for low frequency and high CPA [Source 1, 22:00], or upper-funnel creative when scaling consumes the available headroom [Source 1, 08:00]. With the user: summarize spend, frequency, CPM and CPA in one comparison table and agree on the specific gap the test should address. Flag conflicting evidence instead of forcing a diagnosis.
8. Test broadly in the same campaign [Source 1, 22:30]. Use a new ad set if it can be supported through learning and prepare two variations of the same concept [Source 1, 23:30]. Give each variation three creatives, two primary texts and two headlines built around distinct reasons to care [Source 1, 24:30]. Keep the creatives consistent in format, aspect ratio, media type and marketing angle [Source 1, 25:30]. With the user: draft two compact 3:2:2 briefs using their assets, with three visual descriptions, two objection-handling texts and two distinct headlines per brief. Record the ad set choice and the campaign-level success condition.

## Checks / done criteria

- Deliver one decision sheet containing the target CPA, actual seven-day CPA, headroom, recommended move, supporting figures and next review condition.
- Verify that all comparisons use matching acquisition definitions, reporting periods and currencies. Treat average order value minus CPA as a limited proxy that excludes other business costs.
- For an increase, show the old and proposed daily budgets, percentage change, spending limit and eligibility calculation. Additional spending can increase CPA without producing additional sales.
- For a pause, identify one ad by name or ID and show its spend share, CPA and profit proxy beside campaign benchmarks.
- For a creative test, verify that both briefs address the same diagnosed problem. Judge success by whether the test earns spend and restores enough campaign headroom to increase the budget [Source 1, 08:00].
- If a successful test restores headroom, leave it running and return to the budget decision [Source 1, 26:30]. If it receives spend without restoring sufficient headroom, retire it and test another concept [Source 1, 27:00]. For an underspent lower-funnel test, consider an ad-set spending minimum [Source 1, 27:00] starting around 20% [Source 1, 27:30], subject to the user's budget and approval.
- Clearly distinguish proposed changes from changes actually made. No increase, pause or creative test guarantees improved performance.

## Sources

1. [The NEW BEST Way To Scale Facebook Ads](https://www.youtube.com/watch?v=yJS_tqi642Y&t=60s)
   - [01:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=60s) — Review 30 days by week for changes in performance, CPM and frequency after increasing budgets.
   - [03:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=180s) — Compare the maximum acceptable acquisition cost with actual trailing seven-day CPA.
   - [03:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=210s) — Headroom is the gap between actual CPA and the maximum acceptable CPA.
   - [05:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=330s) — The first move is a budget increase when sufficient headroom exists.
   - [06:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=390s) — Choose the highest-spending inadequate ad below 40% of spend for removal.
   - [08:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=480s) — Use upper-funnel creative when scaling consumes headroom. A successful test receives spend and restores the ability to increase the budget.
   - [09:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=540s) — The recommended increase uses no more than half the available headroom.
   - [14:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=840s) — A $50 CPA target and seven-day CPA of $45 or less qualify for the example 5% budget increase.
   - [14:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=870s) — Run conditional scaling two or three times weekly, with Monday, Wednesday and Friday as an example.
   - [15:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=900s) — Conditional scaling depends on enough transactions to stabilize the trailing seven-day average.
   - [17:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1020s) — Daily frequency relative to the campaign baseline indicates whether an ad sits higher or lower in the funnel.
   - [18:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1080s) — Compare CPA expectations with relative frequency and CPM when evaluating an ad's role.
   - [18:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1110s) — The video calculates its gross profit per transaction metric as average order value minus CPA.
   - [20:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1200s) — Sort ads by spend and screen for spending shares from 10% through 40%.
   - [20:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1230s) — Look for above-average CPA and below-average gross profit per transaction. Revisit removal after three days if headroom remains insufficient.
   - [22:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1320s) — Low frequency and high CPA indicate a need for lower-funnel creative.
   - [22:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1350s) — Run 3:2:2 creative tests with broad targeting in the same campaign.
   - [23:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1410s) — Use a new ad set when affordable and test two variations addressing the same problem.
   - [24:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1470s) — Each 3:2:2 ad contains three creatives, two primary texts and two meaningfully different headlines. Primary text can address objections.
   - [25:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1530s) — Keep the creative format, aspect ratio, media type and marketing angle consistent across the test.
   - [26:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1590s) — When a test earns spend and restores scaling capacity, leave it running and increase the budget.
   - [27:00](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1620s) — Replace a spending test that fails to restore scaling capacity. An underspent lower-funnel test may warrant an ad-set spending minimum.
   - [27:30](https://www.youtube.com/watch?v=yJS_tqi642Y&t=1650s) — The suggested starting spending minimum is around 20%, followed by another campaign-level headroom check.

Curated from Professor Charley T's public work. Not affiliated with or endorsed by Professor Charley T.
