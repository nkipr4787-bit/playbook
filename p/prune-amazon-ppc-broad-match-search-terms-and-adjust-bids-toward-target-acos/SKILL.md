---
name: prune-amazon-ppc-broad-match-search-terms-and-adjust-bids-toward-target-acos
description: "Use this skill to review an existing Amazon PPC broad-match campaign, identify unwanted search traffic and adjust bids. It uses conversion rate and search relevance to guide exclusions, then compares current bids with revenue per click and target ACoS."
---

# Prune Amazon PPC broad-match search terms and adjust bids toward target ACoS

## Purpose

Optimize an existing multi-keyword broad-match campaign by adjusting placements according to ACoS [Source 1, 20:30], identifying competitor searches for optional isolation [Source 1, 22:30], applying a campaign-specific negative phrase list [Source 1, 25:00] and revising individual keyword bids toward target ACoS [Source 1, 25:30].

## When to use

- Use an existing Amazon multi-keyword broad-match campaign [Source 1, 20:30]. Work directly in the Amazon ad console without additional software or spreadsheets [Source 1, 01:30].
- Have access to campaign bid adjustments and settings [Source 1, 21:00], ad-group targeting [Source 1, 21:30], search terms [Source 1, 22:00] and negative targeting [Source 1, 25:00].
- Use the product's conversion rate to estimate clicks per sale [Source 1, 24:00] and target-level sales, clicks and target ACoS to calculate reference bids [Source 1, 26:00].

## Intake questions

1. Which multi-keyword broad-match campaign should I optimize, and can I access and edit it in your Amazon ad console?
2. What are your target ACoS and conversion rate?
3. What product are you advertising, which searches are highly relevant or irrelevant to it, and which brands are yours or your competitors'?
4. Which competitor-brand searches, if any, do you want to isolate in a separate campaign?
5. What are the current placement ACoS figures and modifiers, bidding strategy, impression status, active variations, keyword bids, target sales and clicks, search-term performance and existing negatives?

## Branching plan based on answers

- If top of search has the best ACoS, increase its placement modifier [Source 1, 20:30]. If rest of search also performs well, give it a smaller increase [Source 1, 21:00]. If product pages perform worst as in the demonstration, leave their modifier at zero [Source 1, 21:00].
- If up-and-down bidding was used because impressions were difficult to obtain and impressions are now coming in, switch to down-only bidding [Source 1, 21:00]. Down-only is generally the preferred default [Source 1, 21:00].
- If a search contains words clearly irrelevant to the product, identify it for exclusion [Source 1, 22:30]. If competitor isolation is wanted, negate every search containing a competitor's name in the current campaign [Source 1, 23:00]. Reserve those terms for a competitor-brand offense campaign that excludes the advertiser's own branded terms [Source 1, 22:30].
- If a nonconverting search has fewer than about three times the expected clicks per sale, it is probably too early to exclude it for poor performance [Source 1, 23:00] [Source 1, 23:30]. If it is highly relevant, consider retaining it even after it has spent money without generating sales [Source 1, 23:30].
- If the search reaches the suggested click level and relevance is doubtful or there is another reason it may convert poorly, consider negating it or at least lowering the corresponding target bid [Source 1, 24:30].
- If ACoS is slightly above target, decrease the bid slightly [Source 1, 25:30]. If it is substantially higher, make a larger incremental reduction [Source 1, 25:30]. If it is below target, increase the bid a little [Source 1, 26:30].

## Step-by-step actions

1. Open the campaign and select Bid Adjustments. Compare placement ACoS [Source 1, 20:30]. In the demonstration, top of search performed best and was also likely helping ranking [Source 1, 20:30]. The creator added a 25% modifier there, made a smaller increase for the well-performing rest-of-search placement and left the worst-performing product pages at zero [Source 1, 21:00]. Make placement changes incrementally [Source 1, 21:00].
2. Open Campaign Settings and apply the bidding-strategy decision based on impressions [Source 1, 21:00]. Review Ads for active variations. In the demonstration, only the best-performing variation was enabled [Source 1, 21:00].
3. Open Targeting and identify the submitted keywords. The example contained six targets [Source 1, 21:30]. For broad-modified targets, Amazon must include each plus-prefixed word but can change word order and add surrounding words [Source 1, 21:30]. Ordinary broad match permits word substitutions [Source 1, 21:30]. Compare target performance and volume. The example's highest-volume target, door stoppers decorative, was its best or second-best performer [Source 1, 22:00].
4. Before changing target bids, open Search Terms to examine actual searches [Source 1, 22:00]. Identify clearly irrelevant words and competitor-brand searches [Source 1, 22:30]. Where isolation is wanted, collect all searches containing competitor names for exclusion from this campaign [Source 1, 23:00] and separate them for a competitor-only offense campaign [Source 1, 22:30].
5. For searches without sales, calculate expected clicks per sale as 1 divided by conversion rate [Source 1, 23:30] [Source 1, 24:00]. Generally wait for about three times that click count before excluding a search for poor performance [Source 1, 23:00]. The demonstrated waiting point is 30 clicks [Source 1, 24:30]. Apply relevance judgment before deciding whether to retain the term, negate it or lower its target bid [Source 1, 24:30].
6. Compile the negative keyword list. The demonstrated list included poorly performing competitor terms selected for isolation and other poorly performing searches [Source 1, 25:00]. Open Negative Targeting, select Add Negative Keywords, choose Negative Phrase, paste the list and click Add Keywords [Source 1, 25:00].
7. Return to Targeting after applying phrase negatives [Source 1, 25:30]. Compare each target's ACoS with the desired ACoS. The creator reduced the leading sales target from 1.25 to 1.20 because its ACoS was only slightly high [Source 1, 25:30]. For the much higher-ACoS target, the reduction was 25 cents, about 20% [Source 1, 25:30].
8. Calculate a reference bid for an individual target by dividing sales by clicks and multiplying revenue per click by target ACoS [Source 1, 26:00]. In the example, $239 divided by 100 clicks produced $2.39 per click. The creator multiplied this by 0.25 and stated an ideal bid of 59 cents [Source 1, 26:00]. The actual reduction was only 25 cents to avoid a dramatic change [Source 1, 26:00]. For another target moderately above the desired ACoS, the creator reduced the bid from 1.25 to 1.1 and increased another bid slightly because its ACoS was below target [Source 1, 26:30].

## Checks / done criteria

- Confirm that the search-term review preceded individual bid changes [Source 1, 22:00] and that phrase exclusions were applied before returning to Targeting [Source 1, 25:30].
- Avoid excluding a search merely because it has reached the expected clicks per sale. The example waits for 30 clicks and still allows discretion for highly relevant searches [Source 1, 24:30].
- Check that competitor terms selected for isolation exclude the advertiser's own brand from the separate offense campaign [Source 1, 22:30].
- Confirm the newly added negative phrases appear alongside the campaign's existing negatives [Source 1, 25:00]. Negative phrase matching prevents searches containing the excluded word from triggering the ad [Source 1, 09:30] [Source 1, 10:00].
- Check that placement changes are incremental [Source 1, 21:00] and that individual bid changes reflect how far ACoS is above or below target [Source 1, 25:30] [Source 1, 26:30]. Treat calculated bids as approximate because placement modifiers also affect bidding [Source 1, 08:00]. Avoid immediately moving every bid to its calculated value [Source 1, 08:00].
- The demonstrated optimization is complete once the negative keywords are visible [Source 1, 25:00] and the individual target bids have been adjusted [Source 1, 26:30].

## Sources

1. [Amazon PPC Campaign Optimization (for Profit) - 2027 Step by Step Walkthrough](https://www.youtube.com/watch?v=fkilOVnA4J0&t=90s)
   - [01:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=90s) — The demonstration uses the Amazon ad console directly, without separate software or spreadsheets, and identifies the ad-group optimization tabs.
   - [08:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=480s) — Calculated bids are approximate because placement modifiers affect effective bidding. The formula does not call for immediately resetting every bid.
   - [09:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=570s) — The creator normally selects negative phrase matching and explains that it suppresses searches containing the excluded wording.
   - [10:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=600s) — The vinyl example illustrates excluding searches that contain a word through negative phrase matching.
   - [20:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1230s) — Open the multi-keyword broad-match campaign and compare placement ACoS in Bid Adjustments. Top of search performs best in the example and is likely helping ranking.
   - [21:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1260s) — The example adds a 25% top-of-search modifier, gives rest of search a smaller increase and leaves product pages at zero. Up-and-down bidding changes to down-only as impressions arrive. Only the best variation is active.
   - [21:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1290s) — The example has six submitted targets. Plus-prefixed broad-modified words must appear but can be reordered or surrounded by additional words. Ordinary broad match permits substitutions.
   - [22:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1320s) — The highest-volume decorative door stopper target is among the strongest performers. Review Search Terms before changing submitted target bids.
   - [22:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1350s) — Identify clearly irrelevant searches. Competitor-brand terms can be excluded and isolated in a dedicated offense campaign containing competitors' brands and excluding the advertiser's own brand.
   - [23:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1380s) — For isolation, negate every search containing a competitor name. For poor performance, generally wait for about three times the expected clicks per sale.
   - [23:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1410s) — Earlier exclusion is probably premature. The creator retains a highly relevant search despite spend without sales and begins the expected-click calculation with 1 divided by the conversion rate.
   - [24:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1440s) — At 10% conversion, 1 divided by .1 yields 10 expected clicks per sale. The creator describes about a 64% probability of being right at that point and advises waiting about three times as long.
   - [24:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1470s) — The example waits for 30 clicks. Highly relevant terms may be retained. Doubtful relevance or conversion prospects may justify exclusion or a lower target bid.
   - [25:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1500s) — Compile selected competitor and poor-performing searches, paste them into Add Negative Keywords under Negative Phrase, add them and confirm their appearance alongside previous negatives.
   - [25:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1530s) — After phrase exclusions, return to Targeting. A slightly high-ACoS bid falls from 1.25 to 1.20. A much higher-ACoS target receives a 25-cent reduction, about 20%.
   - [26:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1560s) — The worked example divides $239 by 100 clicks for $2.39 revenue per click and multiplies by 0.25 target ACoS. The creator states an ideal bid of 59 cents and implements a 25-cent reduction to avoid an excessive change.
   - [26:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=1590s) — Another moderately above-target bid falls from 1.25 to 1.1. A below-target bid rises slightly, completing the demonstrated broad-match optimization.

Curated from Chris Rawlings's public work. Not affiliated with or endorsed by Chris Rawlings.
