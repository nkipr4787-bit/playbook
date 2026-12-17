---
name: build-an-amazon-auto-campaign-bulk-file-with-split-targeting-and-matched-negatives
description: "Use the updated legacy spreadsheet to build Amazon Auto campaigns with combined or separate targeting groups. Generate the campaign and negative keyword rows, then check their names and targeting states before upload."
---

# Build an Amazon Auto campaign bulk file with split targeting and matched negatives

## Purpose

Build a legacy Amazon Ads bulk upload sheet for Auto campaigns with the user's chosen targeting combinations [Source 1, 04:00] or separate campaigns for individual targeting groups [Source 1, 06:00]. Include the selected bids and targeting states [Source 1, 04:00] and associate negative keywords with the correct campaign and ad group names [Source 1, 10:30].

## When to use

- Use the updated legacy spreadsheet creator [Source 1, 00:30], available through the link in the video's first comment [Source 1, 01:00]. The updated link prompts you to make a copy in Google Drive [Source 1, 12:00].
- Use Amazon Ads Bulk Operations report access to look up a portfolio number when needed [Source 1, 01:30].
- Use the legacy format for explicit Auto targeting rows [Source 1, 00:30]. The newer spreadsheet format rejects the four targeting rows [Source 1, 11:30].

## Intake questions

1. Can you provide an editable copy of the updated legacy spreadsheet and the ASIN, campaign title text and date to use?
2. Should the campaign be enabled or paused, what daily budget should it use, and which numeric portfolio record ID or Bulk Operations report can you provide if assigning a portfolio?
3. What bidding strategy, top-of-search adjustment, product-page adjustment and default ad group bid should I use?
4. Which of close match, loose match, substitutes and complements should run together or separately, and what bid should each enabled group use?
5. Which negative keywords should go into each destination campaign, if any?

## Branching plan based on answers

- If the portfolio number is needed, download any Bulk Operations report and open its Portfolios tab [Source 1, 01:30]. Copy the portfolio record ID from the matching entry [Source 1, 02:00].
- If the user wants one combined campaign, use the combined output for the chosen targeting groups [Source 1, 03:30]. The selection can include three groups with one paused [Source 1, 11:00].
- If the user wants two campaigns split by what they target, combine close match and loose match for keywords and combine substitutes and complements for ASINs [Source 1, 04:30].
- If the user wants individual campaigns, use the separate campaign output for the selected groups [Source 1, 05:00]. For all four separately, copy the four generated campaigns together [Source 1, 07:00].
- If negatives belong to the all-in-one campaign, choose the first, all-in-one destination [Source 1, 08:00]. If they belong to separate close match and loose match campaigns, copy the close match negatives first, then switch to loose match and copy its negatives separately [Source 1, 10:00].

## Step-by-step actions

1. Set the campaign to enabled or paused and enter the title text in the updated legacy spreadsheet [Source 1, 01:00]. Enter the daily budget, shown as 11 in the example [Source 1, 01:30].
2. For a portfolio assignment, enter the numeric portfolio record ID [Source 1, 02:00]. The portfolio name cannot be used in that field [Source 1, 01:30].
3. Enter the top-of-search and product-page bid adjustments, which can be left at zero [Source 1, 02:00]. Choose the bidding strategy from options including down only and fixed bids [Source 1, 02:30]. The creator describes down only as the most common choice [Source 1, 02:30]. Paste the ASIN [Source 1, 02:30].
4. Fill in the required default ad group bid before choosing targeting groups [Source 1, 03:00]. Enter individual bids for the groups to enable and leave the bid cells empty for groups to pause [Source 1, 04:00]. In the demonstration, the creator changes a bid from 20 cents to 50 to make the difference easier to see [Source 1, 03:30].
5. Use the generated title, which combines the entered text, ASIN and date [Source 1, 02:30] followed by the selected targeting [Source 1, 03:00]. The targeting portion changes automatically with the selection [Source 1, 05:00]. Choose the combined output for the selected mix [Source 1, 04:00] or the individual campaign outputs for separate targeting [Source 1, 05:00].
6. For a combined campaign with negatives, select the destination by its generated title, then copy the campaign and targeting rows into the upload sheet [Source 1, 08:00]. Copy the generated negative keyword rows from farther down the spreadsheet and paste them into the same upload sheet [Source 1, 08:30].
7. For separate campaigns, copy the selected campaign blocks into the upload sheet [Source 1, 09:30]. All four individual campaigns can be copied at once [Source 1, 07:00]. For each campaign receiving negatives, select its destination and copy and paste its generated negative keyword rows separately, as shown for close match followed by loose match [Source 1, 10:00].

## Checks / done criteria

- Verify that each group with a bid is enabled at the intended bid and each group with a blank bid is paused [Source 1, 04:00]. The mixed example produces one campaign with two groups enabled and two paused [Source 1, 06:30].
- In separate campaigns, check that only the designated group is enabled and the others are paused, as shown for substitutes and complements [Source 1, 05:30]. The full split produces four campaigns, each with its own targeting group [Source 1, 06:00].
- Match the campaign and ad group names on the negative keyword rows to the corresponding creation rows. Row order does not matter [Source 1, 10:30]. Selecting substitutes instead of the combined destination changes the generated campaign names [Source 1, 08:30]. A campaign name mismatch causes an upload error [Source 1, 09:00]. Select the correct destination and copy its generated negatives [Source 1, 08:00] [Source 1, 08:30].
- Keep the upload sheet in legacy format [Source 1, 00:30]. In the newer format, including the four explicit targeting rows causes rejection of the entire bulk file [Source 1, 11:30]. None of its changes take effect in the account [Source 1, 12:00].

## Sources

1. [Amazon PPC Bulk Operations - Creating Auto Campaigns Using Updated Bulksheet Files in Legacy Format](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=30s)
   - [00:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=30s) — The creator updated the legacy spreadsheet creator because the newer format removed targeting functionality.
   - [01:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=60s) — The file link is in the first comment. The campaign can be enabled or paused and given title text.
   - [01:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=90s) — The example daily budget is 11. Portfolio assignment requires a number rather than a name. Any downloaded Bulk Operations report contains a Portfolios tab.
   - [02:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=120s) — Copy the numeric portfolio record ID for the intended portfolio. Top-of-search and product-page bid adjustments can stay at zero.
   - [02:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=150s) — Enter the desired adjustments, choose a bidding strategy and paste the ASIN. Down only and fixed bids are shown, with down only described as most common. The generated title begins with the entered text, ASIN and date.
   - [03:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=180s) — The chosen targeting completes the title. The default ad group bid must be filled in before targeting selection.
   - [03:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=210s) — The combined output creates one campaign using the chosen targeting. The creator changes a bid from 20 cents to 50 to illustrate the difference.
   - [04:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=240s) — The spreadsheet applies the entered bids, enables the two groups with bids and pauses the two with empty bid cells. A campaign can combine the selected groups.
   - [04:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=270s) — An optional two-campaign split pairs close match and loose match for keyword targeting and substitutes and complements for ASIN targeting.
   - [05:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=300s) — Changing the targeting selection updates the title automatically. A separate section generates individual campaigns.
   - [05:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=330s) — The separate substitutes and complements outputs enable their respective targeting groups and pause the others.
   - [06:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=360s) — Copying the full set of individual outputs creates four campaigns with separate targeting.
   - [06:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=390s) — The mixed example creates one campaign with two enabled groups and two paused groups.
   - [07:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=420s) — The four individual campaign blocks can be copied together.
   - [08:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=480s) — Select the negative keyword destination using the distinct campaign titles. The all-in-one choice is first. Copy the campaign and targeting rows to the upload sheet.
   - [08:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=510s) — Copy and paste the generated negatives for the selected campaign. Selecting substitutes instead of all-in-one changes the campaign names on those rows.
   - [09:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=540s) — Uploading rows with a mismatched campaign name produces an error.
   - [09:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=570s) — The creator pastes two separate campaign blocks with different titles before assigning negatives.
   - [10:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=600s) — Select close match and paste its negatives, then switch to loose match and separately copy and paste that campaign's negatives.
   - [10:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=630s) — Rows may be interspersed as long as the campaign and ad group names match their corresponding creation rows.
   - [11:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=660s) — A combined campaign can use three targeting groups and leave one paused.
   - [11:30](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=690s) — The newer spreadsheet format rejects the four explicit targeting rows and causes the bulk file to fail.
   - [12:00](https://www.youtube.com/watch?v=WhW5awAOJgQ&t=720s) — A rejected file applies none of its changes. The updated download link prompts the user to create a Google Drive copy.

Curated from Ads Mastery Circle's public work. Not affiliated with or endorsed by Ads Mastery Circle.
