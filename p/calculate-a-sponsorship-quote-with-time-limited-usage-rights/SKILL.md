---
name: calculate-a-sponsorship-quote-with-time-limited-usage-rights
description: "Use this playbook to price whitelisting and content licensing during sponsorship negotiations. It applies percentage-based pricing guidelines to the creation fee and requested duration, then checks the proposed permissions against exclusivity commitments. The percentages are negotiation guidelines, not established market rates."
---

# Calculate a sponsorship quote with time-limited usage rights

## Purpose

Help the user calculate a sponsorship quote and draft limited usage permissions. Treat the percentage rates as rules of thumb that the user can adjust during negotiation.

## When to use

Use this when a brand requests permission to advertise through a creator’s account or reuse sponsored content on its own platforms, including when future advertising is undecided.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What is your content creation fee before usage charges, in which currency, and what content does it cover?
2. Will the brand boost posts through your account, use content on its own channels, do both, or decide later?
3. Which channels does the brand want to use, and will each use involve paid advertising or organic sharing?
4. How many days of usage does the brand want for each arrangement, and has it requested perpetual rights?
5. What competitor restrictions and exclusivity dates apply? Paste the relevant contract wording if available.

## Branching plan based on answers

The following branch rules and output formats are implementation choices for this chat. The underlying pricing guidelines appear in the cited actions.

- **Whitelisting only:** Calculate the whitelisting surcharge and identify the creator account covered.
- **Licensing only:** Calculate the licensing surcharge and list the permitted brand channels and uses.
- **Both:** Show separate surcharge calculations. Ask whether the user wants to combine them before issuing a combined total, since the method does not specify a bundled rate.
- **Undecided whitelisting:** Show the current quote separately from an optional future whitelisting price.
- **Perpetual or unspecified duration:** Ask the user to choose a finite counterproposal. Leave the affected total pending until a duration is available.
- **Partial 30-day periods:** Ask the user how to price the remainder. Do not assume rounding or prorating.
- **Missing tools or contract access:** Work from pasted wording or the user's description, show the arithmetic directly in chat and mark unverified permissions as unresolved.

## Step-by-step actions

1. Identify paid boosting through the creator’s account as whitelisting [Source 1, 00:30] and reuse on the brand’s own social pages or website as licensing [Source 1, 01:30]. In this chat, summarize each requested use by account owner, channel and rights category for the user to confirm.
2. Distinguish paid advertising from organic resharing and establish the requested duration [Source 3, 02:30]. In this chat, record the creation fee, currency and number of agreed 30-day periods for each use.
3. Calculate whitelisting at an additional 25% of the creation fee for every 30 days of boosting [Source 1, 03:00]. In this chat, show the applicable surcharge as creation fee × 0.25 × periods, then show the creation fee plus that surcharge.
4. Offer an optional contract provision that establishes future whitelisting pricing in advance [Source 1, 03:30]. In this chat, if whitelisting is undecided, draft a short optional term stating the applicable fee per 30 days and keep it outside the current total.
5. Calculate licensing at an additional 15% of the creation fee for each 30-day period [Source 1, 04:00]. In this chat, show the applicable surcharge as creation fee × 0.15 × periods and produce an itemized quote with the base fee counted once.
6. Flag perpetual permissions because they allow indefinite use [Source 1, 04:30]. In this chat, replace any open-ended permission in the proposed terms with the user's chosen finite duration or mark it for negotiation.
7. Review permissions covering the creator’s name, likeness and content [Source 2, 01:00], including broader media such as print, billboards and television [Source 2, 01:30]. Request removal of unnecessary permissions or additional compensation for broader use [Source 2, 02:00]. In this chat, separate included channels from permissions to remove or price separately.
8. Check which competitors are restricted and for how long [Source 3, 03:00], then consider aligning the paid advertising period with exclusivity [Source 2, 03:00]. In this chat, flag mismatched periods, propose an aligned alternative where appropriate and present the revised quote alongside a short proposed usage clause for the user to review.

## Checks / done criteria

These are chat-specific completion checks.

- The quote identifies the covered content, currency, creation fee, usage type, rate, duration, surcharge and total.
- Each surcharge can be reproduced from the displayed arithmetic. The base fee appears once in the total.
- Optional rights appear separately from current charges.
- The proposed terms identify permitted accounts, channels, advertising or organic use, and a finite usage period.
- Broader permissions and potential exclusivity conflicts are visibly flagged.
- Any unresolved pricing decision is labeled pending. Ask the user to confirm the proposed scope and price before presenting them as settled.

## Sources

1. [How Much to Charge for Whitelisting and Licensing Influencer Content](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=30s)
   - [00:30](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=30s) — Whitelisting gives a brand advertiser access to boost posts through the creator’s account.
   - [01:30](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=90s) — Licensing permits content reuse on brand-owned platforms such as social pages and websites.
   - [03:00](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=180s) — The suggested whitelisting surcharge is 25% of the creation fee per 30 days of boosting.
   - [03:30](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=210s) — An optional contract provision can establish the price of future whitelisting in advance.
   - [04:00](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=240s) — The suggested licensing surcharge is 15% of the creation fee for each 30-day period.
   - [04:30](https://www.youtube.com/watch?v=s_2cSRv2uxo&t=270s) — Perpetual usage permits indefinite use, which the speaker advises against granting.
2. [Usage Rights, Paid Media, Whitelisting | Brand Deals 101 | Creator Wizard](https://www.youtube.com/watch?v=V1Xq7jq-grI&t=60s)
   - [01:00](https://www.youtube.com/watch?v=V1Xq7jq-grI&t=60s) — Usage permissions can cover the creator’s name, likeness and content on brand-owned channels.
   - [01:30](https://www.youtube.com/watch?v=V1Xq7jq-grI&t=90s) — Broad usage language may include print, billboards and television.
   - [02:00](https://www.youtube.com/watch?v=V1Xq7jq-grI&t=120s) — Broader permissions warrant additional compensation or removal when unnecessary.
   - [03:00](https://www.youtube.com/watch?v=V1Xq7jq-grI&t=180s) — Aligning paid advertising with exclusivity is recommended to reduce conflicts with subsequent competitor partnerships.
3. [5 Brand Deal Pricing Mistakes (Don't Do This)](https://www.youtube.com/watch?v=ngf5bO32JWA&t=150s)
   - [02:30](https://www.youtube.com/watch?v=ngf5bO32JWA&t=150s) — Determine whether the brand wants paid advertising or organic resharing and establish duration.
   - [03:00](https://www.youtube.com/watch?v=ngf5bO32JWA&t=180s) — Identify which competitors are covered by exclusivity and how long the restriction lasts.

Curated from Justin Moore's public work. Not affiliated with or endorsed by Justin Moore.
