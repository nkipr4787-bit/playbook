---
name: move-winning-facebook-ads-into-one-main-ad-set-without-losing-engagement
description: "Use this playbook to work through a Facebook Ads Manager migration with the user. Help them identify profitable ads, retrieve the original post IDs and verify that the existing posts appear in the destination ad set. If the account has no proven ads, prepare its first creative test instead."
---

# Move Winning Facebook Ads Into One Main Ad Set Without Losing Engagement

## Purpose

Help the user consolidate profitable Facebook ads by reusing their original posts. Produce a migration table and a separate creative-test brief, then agree on what to review after launch.

## When to use

Use this when reorganizing an existing Facebook ad account into a broad campaign or preparing a new account for creative testing. The walkthrough uses an older Ads Manager interface, so confirm which controls the user can see.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which broad campaign and main ad set will you use, and how many ads are already in that set?
2. Which ads performed best over roughly the last 30 days, and what were their spend and results?
3. What metric and target define a profitable ad for your business, and what daily spend have you approved?
4. Can you open the original Facebook posts in Ads Manager, or can you share their URLs or screenshots here?
5. What new images or videos, primary text and headlines do you have available for a separate creative test?

## Branching plan based on answers

The branch rules and the “With the user:” sections are this playbook’s adaptations, not the creator’s claims.

- **Proven ads available.** Complete steps 1–7 and prepare step 8 for the follow-up. Deliver a migration table with one row per selected post.
- **No proven ads.** Complete step 1, leave the main set empty and go directly to step 8. Deliver a test brief with any missing assets identified.
- **Profitability unclear.** Use step 2 to build a candidate list. Mark decisions pending until the user supplies the missing results or target.
- **Main set full.** Check the limit displayed in the account and prepare the next numbered main set if needed. Record the destination for each post.
- **No direct Ads Manager access or missing controls.** Work from pasted results, URLs and screenshots. Give the user the next visible click and record unverified items as pending. If Dynamic creative is unavailable, deliver the test brief without claiming the test is configured.

## Step-by-step actions

1. Set up a main ad set in the broad campaign [Source 2, 02:30] and keep Dynamic creative off there [Source 2, 03:30]. Name it Main 01 to reflect the demonstrated 50-ad capacity [Source 1, 03:30], continuing with Main 02 when another set is needed [Source 1, 04:00]. With the user: Confirm the campaign, destination name, available capacity and visible toggle state.
2. Review the top ads from roughly the past 30 days [Source 1, 07:30] and use the demonstrated initial batch of three to six ads as a guide [Source 1, 09:30]. With the user: Compare spend and results against their profitability target, then start a table with columns for ad name, spend, result, post ID, destination and verification status. Leave out ads that do not qualify.
3. Open each selected ad through Preview → Share → See Facebook post with comments [Source 1, 07:30]. With the user: Match the visible creative and text to the candidate row and save the original post URL.
4. Copy the final numeric identifier from the post URL, or click the post date if the URL looks different [Source 1, 08:00]. The resulting `pfbid` can also identify the post [Source 1, 08:30]. For a dynamic ad, click the chosen variation’s timestamp instead of copying the `dco_ad_id` link [Source 2, 12:00]. With the user: Enter the identifier beside the correct ad and flag any ambiguous variation for review.
5. Create an ad in the destination set [Source 1, 08:00]. Under Ad setup, choose Use existing post → Enter post ID, paste the ID to reuse the post and its engagement, and select the domain [Source 1, 08:30]. With the user: Compare the loaded post with the original, including visible comments or reactions, and mark the row verified only when the post matches.
6. Publish the migrated ads first [Source 1, 03:00] and allow two to three days before introducing a dynamic creative test [Source 1, 10:00]. With the user: Confirm the approved spend and launch decision, then record the actual publication status and follow-up date. Keep unapproved changes in draft.
7. Keep the main ad set active and make decisions at the individual ad level [Source 1, 10:30]. Review the last seven days and turn off unprofitable ads [Source 1, 11:00]. With the user: Record the available reporting dates and mark each ad keep, pause or pending against the agreed target. Flag newly launched ads with limited history.
8. Go straight to creative testing if the main set has no winners [Source 1, 11:30]. Enable Dynamic creative in a separate testing ad set [Source 2, 04:00]. Use one message across three creatives [Source 1, 12:00], all images or all videos [Source 1, 12:30], with two primary texts and two headlines [Source 1, 18:00]. With the user: Draft one numbered test brief listing the message, three visual variations, two texts and two headlines. Label previously successful options where evidence exists and mark new alternatives as untested.

## Checks / done criteria

- Every proposed migration has a performance result, a profitability decision, a destination and a post ID or an explicit unresolved issue.
- Each verified ad displays the intended original post. Any engagement that could not be checked is marked unverified.
- The main set and test set have separate names and recorded Dynamic creative settings. An empty main set is acceptable when there are no winners.
- The user has a launch status, an approved spending limit and a review date, or a clear list of what prevents launch.
- The test brief contains one message, three same-format visuals and two options each for primary text and headline, with missing assets identified.
- Advertising costs money. Reusing engagement does not guarantee that past profitability will continue.

## Sources

1. [Broad Targeting & Dynamic Creatives (2024 FACEBOOK ADS TUTORIAL)](https://www.youtube.com/watch?v=RdNw_p793w0&t=180s)
   - [03:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=180s) — Launch existing winners first, then remove underperformers before starting dynamic tests.
   - [03:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=210s) — The walkthrough uses Main 01 and explains the numbering by reference to 50 ads in the main set.
   - [04:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=240s) — Create Main 02 when the first main set can no longer accept ads.
   - [07:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=450s) — Find top ads from about 30 days of results and open Preview, Share and the Facebook post with comments.
   - [08:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=480s) — Create an ad and copy the final numbers from the post URL, or click the date for a different URL.
   - [08:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=510s) — A pfbid is also a post ID. Use existing post and enter the ID to retain engagement, then select the domain.
   - [09:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=570s) — The suggested initial migration batch is three to six ads, left unchanged for a few days.
   - [10:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=600s) — The walkthrough allows two to three days before launching the dynamic creative test.
   - [10:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=630s) — Keep the main ad set running and make pause decisions at the ad level.
   - [11:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=660s) — Review the last seven days and turn off unprofitable individual ads.
   - [11:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=690s) — An account without winning ads can leave the main set empty and proceed to dynamic testing.
   - [12:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=720s) — Three creative variations share one message or theme.
   - [12:30](https://www.youtube.com/watch?v=RdNw_p793w0&t=750s) — Use three photos or three videos without mixing formats.
   - [18:00](https://www.youtube.com/watch?v=RdNw_p793w0&t=1080s) — The demonstrated dynamic test contains three creatives, two body texts and two headlines.
2. [How To Run Dynamic Creative Ads On Facebook - 2023 Tutorial](https://www.youtube.com/watch?v=L4zHimrX1OM&t=150s)
   - [02:30](https://www.youtube.com/watch?v=L4zHimrX1OM&t=150s) — The broad main ad set holds winning ads, while separate numbered sets hold dynamic tests.
   - [03:30](https://www.youtube.com/watch?v=L4zHimrX1OM&t=210s) — Dynamic creative is switched off in the main ad set.
   - [04:00](https://www.youtube.com/watch?v=L4zHimrX1OM&t=240s) — Dynamic creative is enabled in the testing ad sets.
   - [12:00](https://www.youtube.com/watch?v=L4zHimrX1OM&t=720s) — Click an individual dynamic post’s timestamp to change the URL because the dynamic ad ID link is unsuitable for migration.

Curated from Nick Theriot's public work. Not affiliated with or endorsed by Nick Theriot.
