---
name: reconcile-meta-purchase-tracking-against-shopify-orders
description: "Use this skill to assess Meta purchase tracking before relying on advertising data. Compare browser and server events, independently validate server purchases against Shopify orders, and check earlier funnel events for discrepancies."
---

# Reconcile Meta Purchase Tracking Against Shopify Orders

## Purpose

Assess whether Meta is recording purchases accurately enough for advertising decisions. [Source 1, 04:30] Produce a reconciliation of browser and server event totals [Source 1, 03:00] and server purchases against Shopify orders, identifying significant overcounting or undercounting. [Source 1, 04:30]

## When to use

- Use this check before spending your first advertising dollar [Source 1, 01:30] or when already spending $100,000 a month. [Source 1, 01:00]
- Have access to the Meta ad account [Source 1, 02:00] and its pixel under Data Sources in Events Manager. [Source 1, 02:30]
- Have browser and server event data available in View Details. [Source 1, 03:00]
- Have access to the Shopify account and its Orders over time report. [Source 1, 04:00]
- The creator estimates roughly 30 seconds for a quick health check [Source 1, 02:00] and about 20 seconds per event. [Source 1, 02:30]

## Intake questions

1. Which Meta ad account and pixel should I inspect in Events Manager?
2. What do the browser and server event graphs and totals show for each event, including the last seven days?
3. Which Shopify store should I use, and what order count does Orders over time show for the matching dates?
4. What other reported event counts can you validate independently?

## Branching plan based on answers

- If browser and server totals differ by about 10% at most, treat their firing rates as sufficiently close. [Source 1, 03:00]
- If the totals show a larger discrepancy, such as the hypothetical 100 browser events against 200 server events, locate the visible gaps and inspect the last seven days. [Source 1, 03:30]
- If server purchases slightly undercount Shopify orders but remain within 10%, accept the difference. [Source 1, 04:30]
- If Meta significantly overcounts or undercounts purchases against Shopify, flag the discrepancy. [Source 1, 04:30]
- If reviewing events other than Purchase, allow somewhat more variation because tracking can be blocked in different ways. [Source 1, 05:00]

## Step-by-step actions

1. Open Meta Events Manager, select Data Sources, choose the relevant pixel and scroll to Purchase. Start with this event because it is the most important. [Source 1, 02:30]
2. Open Purchase and examine the blue and greenish graph lines together across the displayed period. Identify where they separate. In the demonstration, they aligned for nearly the entire month. [Source 1, 02:30]
3. Open View Details and compare total browser events with total server events to determine whether the pixel and Conversions API fire at similar rates. Look for discrepancies of about 10% at most. [Source 1, 03:00] The creator accepted 3,000 browser events against 3,200 server events as approximately 6% apart. [Source 1, 03:30]
4. Locate visible gaps between the browser and server lines and inspect the last seven days for larger discrepancies. [Source 1, 03:30] In the demonstration, this shorter view made the differences clearer and showed that they were smaller. [Source 1, 04:00]
5. Independently validate the counts by opening Shopify and selecting Orders over time. Retrieve the order total for the comparison period. The demonstration showed 813 orders over the last 7 days. [Source 1, 04:00]
6. Open the matching dates in Events Manager and compare server purchases with Shopify orders. The demonstrated last 7 days covered May 3rd to May 9th, with 783 server purchases against 813 Shopify orders. The creator accepted this slight undercount within 10%. [Source 1, 04:30]
7. Repeat the event check for Initiate Checkout after Purchase. [Source 1, 04:30] Continue with Add to Cart, View Content and Page View, in that order. Validate any reported data that can be independently checked. [Source 1, 05:00]

## Checks / done criteria

- Check the overall graph alongside individual gaps. The creator considered the initial visual check satisfactory despite an isolated point showing 25 browser events against eight server events because the lines were otherwise close. [Source 1, 03:00]
- Confirm whether aggregate browser and server totals fall within about 10% of each other. [Source 1, 03:00]
- Independently check whether the event counts reflect actual Shopify orders. [Source 1, 04:00] Compare the server count and store count over identical dates. [Source 1, 04:30]
- Identify whether Meta is overcounting or undercounting purchases and whether the difference is significant. A slight undercount within 10% was acceptable in the demonstration. [Source 1, 04:30]
- Give Purchase the highest priority and generally require it to remain within 10%. Other events can vary somewhat more because users can block tracking. [Source 1, 05:00]

## Sources

1. [The Only Facebook Ads Video You Will Ever Need](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=60s)
   - [01:00](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=60s) — The foundational checks remain relevant to accounts already spending $100,000 a month.
   - [01:30](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=90s) — The same fundamentals apply before spending the first advertising dollar.
   - [02:00](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=120s) — The creator begins in the ad account's Events Manager and describes a quick health check taking roughly 30 seconds.
   - [02:30](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=150s) — Select Data Sources and the pixel, inspect Purchase first, and visually compare the blue and greenish lines. The demonstrated lines aligned across nearly the entire month. The creator estimates about 20 seconds per event.
   - [03:00](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=180s) — An isolated gap of 25 browser events versus eight server events occurred despite otherwise close tracking. View Details provides aggregate browser and server counts for comparing pixel and Conversions API firing rates, with about 10% discrepancy at most.
   - [03:30](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=210s) — The creator accepts 3,000 browser events versus 3,200 server events as roughly 6% apart. A hypothetical 100 versus 200 illustrates a larger discrepancy. Locate visible gaps and inspect the last seven days.
   - [04:00](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=240s) — The shorter view revealed clearer, smaller differences in the demonstration. Independently validate event data using Shopify Orders over time, which showed 813 orders in the last 7 days.
   - [04:30](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=270s) — For May 3rd to May 9th, Meta recorded 783 server purchases against 813 Shopify orders. The slight undercount was acceptable within 10%, while significant overcounting or undercounting should be identified. Check Initiate Checkout after Purchase.
   - [05:00](https://www.youtube.com/watch?v=vrlCsiGbRyY&t=300s) — Continue with Add to Cart, View Content and Page View, validating available data. Purchase is the priority and should generally remain within 10%. Other events may vary more because users can block tracking.

Curated from Sam Piliero's public work. Not affiliated with or endorsed by Sam Piliero.
