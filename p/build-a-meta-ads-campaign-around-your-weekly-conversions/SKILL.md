---
name: build-a-meta-ads-campaign-around-your-weekly-conversions
description: "Use this playbook to plan a new Meta campaign or simplify an existing one. Compare weekly conversion volumes, decide whether separate testing and scaling ad sets make sense, and give new ads a chance to compete with established performers."
---

# Build a Meta Ads Campaign Around Your Weekly Conversions

## Purpose

Help the user build a compact Meta campaign plan that concentrates conversion data and gives new creatives an opportunity to receive spend.

## When to use

Use this when launching a campaign, reviewing fragmented ad sets, choosing between Purchase and Add to Cart, or deciding whether to separate creative testing from scaling.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. How many products or offers are you advertising, and which one should we plan for first?
2. Can you track completed purchases, leads or both in Meta, and is the Conversions API set up?
3. For the selected offer, how many purchases, leads, initiated checkouts and adds to cart did you record in the last seven days? Mark unavailable counts as unknown.
4. How many campaigns, ad sets and ads currently promote this offer, and how are audiences divided?
5. Which ads are established performers, which new creatives do you want to test, and can you access Meta’s creative testing tool?

## Branching plan based on answers

The branch rules and “With the user:” tasks are this playbook’s adaptations, not the creator’s claims.

- **One offer or several.** For one offer, produce a campaign map covering its ads. For several, work through the selected offer first and leave the others outside the consolidation proposal.
- **Tracking availability.** If purchases are measurable, start with Sales and evaluate Purchase. If only leads are measurable, use Leads and identify the tracked lead event. If neither is measurable, produce a tracking checklist and leave the optimization event pending.
- **Event frequency.** If purchases fall below 50 per week while an earlier event reaches 50, show both counts and retain Purchase as a candidate. If counts are unknown, provide a provisional recommendation and list the missing figures.
- **Testing capacity.** Below 100 weekly conversions for the proposed event, keep testing consolidated. At 100 or more, preferably higher, consider a testing ad set and a scaling ad set only if both can receive sufficient conversions. If the distribution is unclear, keep the consolidated plan.
- **Tool access.** If Meta’s creative testing tool is available, prepare a test using the selected new ads. Otherwise, provide a manual creative comparison log and flag that new ads may receive little spend. If you cannot access the account, use figures and settings supplied in chat.

## Step-by-step actions

1. Choose Sales when purchases can be tracked directly, or Leads when sales cannot be tracked [Source 1, 00:30]. With the user: Record the proposed objective, the measurable business outcome and any tracking gap.
2. Compare weekly event counts against the cited benchmark of 50 occurrences of the chosen event per week [Source 2, 00:00]. Account for the possibility that optimizing for fewer purchases can outperform optimizing for more frequent adds to cart or initiated checkouts [Source 2, 00:00]. With the user: Make a small table of available events, weekly counts and their proximity to the final business outcome, then select an event and explain the tradeoff.
3. For a single product, group ads into one campaign and one ad set, even when the collection includes 100 ads [Source 3, 00:00]. With the user: Draw a current-to-proposed campaign map and identify which existing ad groups could be combined.
4. Consider running purchase-focused ads to a combined cold and warm audience [Source 3, 00:30]. Favor audience suggestions over further reach restrictions [Source 4, 00:00]. With the user: List the audience suggestions to retain and any existing funnel-stage divisions to review.
5. Review whether the Conversions API is set up [Source 4, 00:00]. With the user: Mark its status as confirmed, missing or unknown and add any necessary setup or verification task to the plan.
6. Keep ads together to concentrate conversion data [Source 5, 00:30]. Consider separate testing and scaling ad sets at 100-plus weekly conversions, ideally more, when each can receive enough data [Source 5, 00:00]. With the user: Compare the expected conversion volume in each proposed ad set and finalize either a consolidated map or a two-ad-set map with a reason for the choice.
7. Introduce new ads through Meta’s creative testing tool [Source 5, 00:30] to give them budget while protecting delivery of existing best performers [Source 5, 01:00]. With the user: Name the established ads and new challengers, then prepare a test record with fields for spend, selected conversions and cost per conversion. If the tool is unavailable, use the same record for manual monitoring and flag ads with insufficient delivery to judge.

## Checks / done criteria

- The user has a compact campaign map naming the offer, objective, optimization event, audience approach and proposed ad sets.
- The event comparison shows actual weekly counts or explicitly marks missing data. The 50-event benchmark is treated as guidance, with the purchase tradeoff explained.
- Any proposed testing and scaling split includes an assessment of conversion volume in each ad set.
- The plan records Conversions API status and identifies the next tracking task, if needed.
- The creative test record distinguishes established ads from challengers and is ready to populate.
- The user understands that testing costs money and that campaign structure alone cannot guarantee sales or lower acquisition costs.

## Sources

1. [Meta ad campaign objectives - tier list](https://www.instagram.com/reel/Dd6vKbPqao8/)
   - [00:30](https://www.instagram.com/reel/Dd6vKbPqao8/) — Prefer Sales for directly measurable purchases and Leads when sales cannot be tracked.
2. [Add To Cart vs Purchase. Which conversion event is best for your Meta ad campaigns?](https://www.instagram.com/reel/DfH2p8YqgRT/)
   - [00:00](https://www.instagram.com/reel/DfH2p8YqgRT/) — The speaker cites 50 weekly events as an optimization benchmark and explains that lower-volume Purchase optimization can outperform higher-volume upstream events.
3. [Best Meta Ad Campaign Structure - Tier List](https://www.instagram.com/reel/DcyQdlzILk8/)
   - [00:00](https://www.instagram.com/reel/DcyQdlzILk8/) — For one product, the speaker favors one campaign and one ad set even with 100 ads.
   - [00:30](https://www.instagram.com/reel/DcyQdlzILk8/) — Purchase-focused ads can often run to a combined cold and warm audience instead of separate funnel-stage campaigns.
4. [5 Meta ad settings killing your results…](https://www.instagram.com/reel/DeeNu-TqUU1/)
   - [00:00](https://www.instagram.com/reel/DeeNu-TqUU1/) — The speaker favors audience suggestions over additional reach restrictions and recommends setting up the Conversions API.
5. [Meta ads testing structures - Tier list](https://www.instagram.com/reel/DeZBlBuKZ8g/)
   - [00:00](https://www.instagram.com/reel/DeZBlBuKZ8g/) — Separate testing and scaling ad sets can work at 100-plus conversions per week, ideally more, if each receives enough conversions.
   - [00:30](https://www.instagram.com/reel/DeZBlBuKZ8g/) — Keeping ads in one ad set concentrates conversion data and can be paired with the creative testing tool.
   - [01:00](https://www.instagram.com/reel/DeZBlBuKZ8g/) — The creative testing approach allocates budget to new ads while protecting delivery of established performers.

Curated from Ben Heath's public work. Not affiliated with or endorsed by Ben Heath.
