---
name: reallocate-amazon-exact-match-bids-and-identify-keywords-for-isolation
description: "Use this skill to optimize an existing Amazon Sponsored Products campaign containing multiple exact-match keywords. Compare placement and keyword ACoS, identify potential exclusions and adjust bids while retaining exposure for relevant high-volume terms."
---

# Reallocate Amazon exact-match bids and identify keywords for isolation

## Purpose

Reallocate placement bids toward stronger-performing placements [Source 1, 13:00] and revise individual keyword bids against the account's target ACoS. [Source 1, 15:00] Preserve exposure for relevant high-volume keywords [Source 1, 15:30] and identify important keywords that may benefit from independent campaign control. [Source 1, 16:00]

## When to use

- Use an existing multi-keyword exact-match campaign [Source 1, 12:30] in Amazon Sponsored Products. [Source 1, 13:00]
- Work directly in the Amazon advertising console without additional software or spreadsheets. [Source 1, 01:30]
- Have access to campaign Bid Adjustments [Source 1, 13:00] and the ad group's Targeting, Negative Targeting and Search Terms tabs. [Source 1, 01:30]

## Intake questions

1. Which existing Amazon Sponsored Products multi-keyword exact-match campaign and ad group should I optimize?
2. What is the account's target ACoS?
3. What are the current bid adjustments and ACoS for top of search, rest of search and product pages?
4. What are the submitted keywords, their current bids, ACoS, sales and volume, and which keywords are relevant and important to the product?
5. Which search terms have actually triggered the ads, and which are irrelevant to the product?

## Branching plan based on answers

- If a placement has the best ACoS, increase its bid adjustment. [Source 1, 13:00] If another placement also performs well compared with the weakest placement [Source 1, 13:00] but has a higher ACoS than the best placement, give it a smaller increase. [Source 1, 13:30]
- If the highest-ACoS placement needs less exposure, lower the overall bid and raise the adjustments for the strongest placements. [Source 1, 13:30] This can reduce exposure on the weakest placement. [Source 1, 14:00]
- If Amazon delivers an exact-match ad against different keywords, keyword exclusions may be necessary. [Source 1, 14:00] If the actual terms are irrelevant, address them through negative targeting. [Source 1, 09:00]
- If the top-selling keyword is well above the account's target ACoS, reduce its bid to limit traffic. [Source 1, 15:00] If it is also the highest-volume keyword and remains relevant, keep it active. [Source 1, 15:30]
- If a keyword performs well and its ACoS is significantly below target, increase its bid incrementally. [Source 1, 15:30]
- If a high-volume keyword has an unfavorable ACoS [Source 1, 15:30] but remains important, consider moving it into its own single-keyword exact-match campaign for tighter control. [Source 1, 16:00]

## Step-by-step actions

1. Open the Sponsored Products campaign and select Bid Adjustments. Compare ACoS across top of search, rest of search and product pages. [Source 1, 13:00]
2. Increase the adjustment for the strongest placement. In the demonstrated campaign, top of search led at 24.8% ACoS, and rest of search also outperformed product pages. [Source 1, 13:00] Give rest of search a smaller increase in that situation because its ACoS is higher. Use small increments of 10 to 20 to 30% maximum at a time. [Source 1, 13:30]
3. Where less exposure is wanted on the weakest placement, consider lowering the overall bid and increasing the adjustments for the best placements. [Source 1, 13:30] This can reduce delivery on the worst-performing placement. [Source 1, 14:00]
4. Review actual delivery in Search Terms. [Source 1, 09:00] Exact-match campaigns usually need little negative targeting, although Amazon sometimes delivers ads against different keywords that may warrant exclusions. [Source 1, 14:00] Address irrelevant terms through negative targeting. [Source 1, 09:00]
5. Open the ad group's Targeting tab to inspect the submitted keyword targets. [Source 1, 14:30] Compare each keyword's ACoS with the other targets and the account's desired ACoS. [Source 1, 15:00]
6. Reduce the bid on an expensive top-selling target to divert some traffic. In the demonstrated account, the target ACoS was 25%, the top-selling keyword was at 45%, and the remaining keywords were in the teens or 20s. [Source 1, 15:00] Keep that keyword active because it had the highest volume and remained relevant. [Source 1, 15:30]
7. Incrementally raise individual bids for well-performing keywords significantly below the target ACoS to seek more exposure. Avoid large bid swings. [Source 1, 15:30]
8. Identify high-volume keywords with unfavorable ACoS [Source 1, 15:30] that remain important enough to consider for keyword isolation, also called keyword graduation. Isolation means removing the keyword from the multi-keyword campaign and placing it in a dedicated single-keyword exact-match campaign. The creator deferred that move in the demonstrated case. [Source 1, 16:00]

## Checks / done criteria

- The strongest placements receive incremental increases, with the smaller increase going to the higher-ACoS placement in the demonstrated comparison. Avoid increases of hundreds of percent at once and keep each increase to 30% maximum. [Source 1, 13:30]
- Negative placement adjustments are unavailable. The alternative is a lower overall bid combined with higher adjustments for stronger placements. [Source 1, 13:30]
- Distinguish actual delivery in Search Terms from submitted targets in Targeting. [Source 1, 09:00] Exact match can still produce exposure on different keywords. [Source 1, 14:00]
- Individual bid changes reflect keyword performance against the account's target ACoS. [Source 1, 15:00] The relevant highest-volume keyword remains active despite its reduced bid, and significantly below-target performers receive incremental increases. [Source 1, 15:30]
- Important keywords suitable for tighter control are identified for possible isolation. Moving them immediately is optional, as demonstrated by the deferred decision. [Source 1, 16:00]

## Sources

1. [Amazon PPC Campaign Optimization (for Profit) - 2027 Step by Step Walkthrough](https://www.youtube.com/watch?v=fkilOVnA4J0&t=0s)
   - [00:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=0s) — Chris Rawlings introduces himself and the Amazon PPC optimization walkthrough.
   - [01:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=90s) — The advertising console supports direct optimization without extra software or spreadsheets and provides ad-group targeting, negative targeting and search term views.
   - [09:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=540s) — Search Terms shows actual delivery, while Targeting shows submitted targets. Irrelevant exposure calls for negative targeting.
   - [12:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=750s) — The next campaign being optimized contains multiple exact-match keywords.
   - [13:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=780s) — Open Sponsored Products Bid Adjustments and compare placement ACoS. Top of search leads at 24.8% in the example, and rest of search also beats product pages.
   - [13:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=810s) — Give the higher-ACoS secondary placement a smaller increase. Use increments of 10 to 20 to 30% maximum. Negative placement adjustments are unavailable, so lowering the overall bid and raising stronger placement adjustments is an alternative.
   - [14:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=840s) — The combined bid changes can reduce exposure on the weakest placement. Exact-match campaigns generally need little negation, although delivery against other keywords can require exclusions.
   - [14:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=870s) — The ad group's Targeting tab lists submitted keyword targets, which may differ from actual delivery even under exact match.
   - [15:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=900s) — Compare individual keyword ACoS with peers and the account target. Against a 25% target, the top seller at 45% receives a bid reduction while the others are in the teens or 20s.
   - [15:30](https://www.youtube.com/watch?v=fkilOVnA4J0&t=930s) — Keep the relevant highest-volume keyword active. Increase bids gradually for strong performers significantly below target ACoS. The high-volume keyword has unfavorable ACoS.
   - [16:00](https://www.youtube.com/watch?v=fkilOVnA4J0&t=960s) — An important keyword may be removed from the multi-keyword campaign and placed in a dedicated single-keyword exact-match campaign for tighter control. This is keyword isolation or graduation, deferred in the example.

Curated from Chris Rawlings's public work. Not affiliated with or endorsed by Chris Rawlings.
