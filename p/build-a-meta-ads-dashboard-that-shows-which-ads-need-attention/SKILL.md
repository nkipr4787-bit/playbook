---
name: build-a-meta-ads-dashboard-that-shows-which-ads-need-attention
description: "Use this playbook to review Meta campaigns against your actual conversion goals. Start with spending and business results, then investigate audience exposure, outbound clicks and video retention. Turn the findings into a short list of ads to review and creative changes to test."
---

# Build a Meta Ads Dashboard That Shows Which Ads Need Attention

## Purpose

Help the user build a conversion-first Meta Ads Manager dashboard and identify where spending deserves attention. Produce a ranked assessment that separates observed business results from possible explanations and ends with a concrete creative test.

## When to use

Use this when reviewing active or completed Meta campaigns, investigating expensive ads or comparing creative tests. It works for purchase and lead-generation campaigns with either image or video ads.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Are you optimizing for purchases, leads or another event, and what cost per result or return on ad spend would be acceptable?
2. What reporting dates, attribution setting and campaign type are you reviewing, including whether prospecting and retargeting are combined or separate?
3. Can you share an Ads Manager export or paste campaign totals and individual ad rows with spend, conversions, cost per result and any available return on ad spend?
4. Which ads are images or videos, how long are the videos, and can you share the creatives or describe their opening, message and visuals?
5. What historical account averages, audience metrics, click metrics and video engagement metrics are available, and do you have access to Varos or Motion?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook’s adaptations, not the creator’s claims.

- **Purchases** — Build the assessment around spend, purchase volume, cost per purchase and return on ad spend (ROAS). Compare results with the user's stated targets.
- **Leads or another event** — Replace purchase columns with the selected event and its cost. Leave ROAS out when attributable revenue is unavailable.
- **No business target** — Report relative performance against comparable account data. Leave profitability and budget recommendations unresolved.
- **Blended or dedicated retargeting** — Apply the relevant frequency reference only when the campaign type and reporting window match. Otherwise report exposure without assigning a threshold.
- **Images only** — Skip video calculations and investigate outbound clicks, messaging, imagery and calls to action. For mixed formats, separate video retention comparisons from image analysis.
- **Limited data or tool access** — Work from pasted rows, screenshots or manually entered figures. Without Varos or Motion, use available account history and build a compact report in chat. If no performance figures are available, deliver the dashboard layout and an unfilled assessment table identifying the missing inputs.

## Step-by-step actions

1. Arrange Ads Manager columns in the order delivery, bid strategy, attribution, budget, amount spent, optimization event and cost per event [Source 2, 01:00]. Include purchase ROAS for ecommerce [Source 1, 02:30]. With the user: Produce a copyable column layout for their objective and record the reporting period and attribution setting alongside it.
2. Sort amount spent from highest to lowest [Source 1, 14:30]. Review campaign totals before individual ads [Source 1, 15:00]. Compare the highest-spending creative with the creative generating the most conversions [Source 2, 05:00]. With the user: Build a table with ad name, spend, results, cost per result, applicable ROAS and target status. Highlight expensive underperformers and any mismatch between the spend leader and conversion leader.
3. Examine reach and impressions together to distinguish individual viewers from repeated displays [Source 1, 04:30]. Use approximately two or lower as the demonstrated blended-campaign frequency reference [Source 2, 01:30]. For dedicated retargeting, the demonstrated reference is four or lower [Source 2, 01:30] over seven days, or eight or lower over a month [Source 2, 02:00]. With the user: Add reach, impressions and frequency to the dashboard. Flag possible repeated exposure for investigation and record the applicable audience type and time window beside each flag.
4. Compare CPM, cost per click and click-through rate with the account baseline [Source 2, 08:30]. Use Varos for benchmarks matched to product, demographic or location [Source 1, 05:30]. Prefer unique outbound click-through rate to broader click measures that include profile and other interactions [Source 1, 06:00]. Pair it with cost per link click, the substitute used when unique outbound CPC was unavailable in the demonstrated setup [Source 1, 06:30]. With the user: Add these columns and identify whether each priority ad shows unusually expensive delivery, weak outbound response or both. Name the comparison used and leave unsupported comparisons open.
5. Add hook and hold rates as custom video metrics in Ads Manager [Source 1, 13:30]. Examine the percentage watching the first three seconds for hook rate [Source 1, 07:00]. Interpret hold rate using ThruPlay at 15 seconds or completion for shorter videos [Source 2, 03:00]. Cross-check average play time because longer videos can inflate that figure [Source 1, 08:30]. With the user: Compare available rates against similar videos and account history. Mark weak opening attention or weak subsequent retention as hypotheses. Request the existing metric definitions if needed and leave unavailable rates blank rather than inventing formulas.
6. Investigate recurring messages, visuals and formats among successful ads [Source 1, 19:00]. Compare the creative's format and featured creator with other top performers [Source 1, 25:30]. Examine production quality and setting [Source 1, 26:00], then contrast the messaging approaches across variants [Source 1, 27:00]. With the user: Annotate the strongest ad and a priority underperformer. Identify one observable difference worth testing, such as a question-led opening versus a numerical comparison, and specify which conversion metric will judge the test.
7. Base optimization decisions on spend and conversion outcomes [Source 1, 12:00]. Avoid using high CPM, high CPC or low click-through rate alone as a reason to stop an ad [Source 2, 08:00]. Review top-performing creatives weekly or monthly in Motion and create separate reports for individual creative tests when useful [Source 1, 22:00]. With the user: Deliver a ranked review table with the evidence, possible explanation and suggested next action for each priority ad. Finish with a reusable creative report containing the strongest result, recurring creative pattern, proposed test and unresolved questions. Keep account changes pending the user's decision.

## Checks / done criteria

- The dashboard layout includes the selected conversion event, its cost and the supporting diagnostic columns appropriate to the creative format.
- The assessment shows campaign totals and ad rows in descending spend order, with the spend and conversion leaders identified where data permits.
- Every performance judgment names its business target or comparison baseline. Missing figures remain visibly missing.
- Frequency observations identify the audience type and reporting period. Video observations account for duration and distinguish opening attention from continued viewing.
- Each suggested optimization has conversion evidence. Diagnostic metrics support hypotheses without being treated as proof of causation.
- The user receives a concrete creative test and a reusable reporting table, or a clearly marked incomplete worksheet when data is unavailable.
- Advertising spend carries risk. Historical results and platform-reported returns do not guarantee profitability or future performance.

## Sources

1. [How to Analyze Facebook Ads Data the Right Way (The 2026 Guide)](https://www.youtube.com/watch?v=CCsty8R0UaA&t=150s)
   - [02:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=150s) — The four primary ecommerce metrics are spend, purchases, cost per purchase and ROAS.
   - [04:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=270s) — Reach counts individual viewers while impressions count displays, including repeated exposure.
   - [05:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=330s) — Varos provides benchmarking context for specific products, demographics and locations.
   - [06:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=360s) — Unique outbound CTR focuses on individual outbound clickers and excludes broader interactions such as profile clicks.
   - [06:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=390s) — Cost per link click is used as an alternative because unique outbound CPC was unavailable in the demonstrated setup.
   - [07:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=420s) — Hook rate is a custom video metric measuring attention through the first three seconds.
   - [08:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=510s) — Average play time is cross-checked against hold rate because longer videos can produce longer viewing times.
   - [12:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=720s) — Spend, conversions, cost per conversion and applicable ROAS guide optimization decisions.
   - [13:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=810s) — Video hook and hold rates require custom metrics in the demonstrated Ads Manager workflow.
   - [14:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=870s) — The analysis starts by sorting ads from highest to lowest spend.
   - [15:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=900s) — The demonstrated review examines campaign-level spending and purchase results before individual ads.
   - [19:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=1140s) — Recurring messaging, visuals and creative formats are examined across successful ads.
   - [22:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=1320s) — Motion is used for weekly and monthly top-creative reviews and separate reports for individual tests.
   - [25:30](https://www.youtube.com/watch?v=CCsty8R0UaA&t=1530s) — Creative format and the featured creator are compared with other top performers.
   - [26:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=1560s) — Imagery analysis includes production quality and the setting of the creative.
   - [27:00](https://www.youtube.com/watch?v=CCsty8R0UaA&t=1620s) — The example compares numerical competitor messaging, a negative question and problem-solution messaging.
2. [How to Analyze Facebook Ads (the right way)](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=60s)
   - [01:00](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=60s) — Dashboard columns begin with delivery, bidding, attribution, budget and spend, followed by the optimization event and its cost.
   - [01:30](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=90s) — The demonstrated frequency preferences are approximately two or lower for blended campaigns and four or lower for dedicated retargeting.
   - [02:00](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=120s) — The retargeting reference uses a seven-day window, with eight or lower as the monthly reference.
   - [03:00](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=180s) — ThruPlay-based hold rate uses 15 seconds or completion for shorter videos and is reviewed alongside average watch time.
   - [05:00](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=300s) — The review compares the highest-converting creatives with those receiving the most spend, substituting leads when applicable.
   - [08:00](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=480s) — High CPM, high CPC or low CTR alone should not trigger stopping an ad.
   - [08:30](https://www.youtube.com/watch?v=ZrUbLzMD6AY&t=510s) — CPM, CPC and click-through rate are diagnostic comparisons against the account baseline.

Curated from Dara Denney's public work. Not affiliated with or endorsed by Dara Denney.
