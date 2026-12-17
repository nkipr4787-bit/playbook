---
name: build-and-test-amazon-primary-images-based-on-shopper-intent
description: "Use Amazon search data to identify what shoppers want and decide which product details to make more visible. Work with the user to photograph the product, generate alternatives in Gemini, and check each rendering against the real item. Prepare a split-test plan that tracks both click-through and conversion rates."
---

# Build and Test Amazon Primary Images Based on Shopper Intent

## Purpose

Help the user turn search behavior into two distinct Amazon primary-image candidates. Deliver an intent comparison, a hypothesis for each candidate, verified images or production briefs, and a test scorecard.

## When to use

Use this when an Amazon seller wants to investigate why shoppers overlook a listing or click without buying, and needs a concrete alternative to the current primary image.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which product and variation are we testing, what comes with it, and can you share or describe its current Amazon primary image?
2. Can you share a Sponsored Products search term report and any organic search data, including the date range, impressions, clicks and orders where available?
3. Which shopper needs or objections matter most, and what product features or printed packaging claims can you verify?
4. Do you have the physical product, a phone camera and access to Gemini image generation, or will we work from existing photos?
5. What image-testing options and performance metrics can you access for this listing?

## Branching plan based on answers

The branch rules and With the user: instructions are this playbook’s adaptations, not the creator’s claims.

- **Search data available.** Compare intent groups within each available traffic source. If files cannot be uploaded, ask for pasted rows. If no performance data exists, use the user's shopper needs to draft provisional hypotheses and leave the baseline blank.
- **Relatively low click-through and strong conversion.** Prioritize a more visible cue for the need that already brings buyers. **Strong click-through and relatively low conversion.** Prioritize an angle or arrangement that clarifies what the shopper receives. Compare against the user's other relevant groups over the same period.
- **Fine print or complex hardware.** Add close-ups of labels, controls, ports and engravings to the reference set. For a simple product, concentrate on shape, material and scale.
- **Missing product or image tools.** Use existing real-world photos or request them from the supplier. If generation or visual inspection is unavailable, produce two shot briefs and a verification checklist. Mark the images as pending.
- **No split-testing access.** Deliver a ready-to-fill scorecard. If only before-and-after figures are available, flag other changes that could explain the difference and keep the conclusion tentative.

## Step-by-step actions

1. Gather paid and organic search data for image testing [Source 1, 00:30]. In Amazon’s ad console, open sponsored ad reports and start a new report [Source 2, 02:00]. Select Sponsored Products, use the 60-day range shown if available, then generate and download the search term report [Source 2, 02:30]. With the user: isolate the chosen variation and record the dates and available counts for each traffic source.
2. Combine repeated keywords across campaigns [Source 2, 03:30]. Group searches by shared intent even when their wording differs, as with relaxing tea and nighttime tea [Source 1, 05:00]. Compare click-through and conversion rates across those groups [Source 2, 06:00]. With the user: build a compact table of intent, example searches, impressions, clicks, orders, click-through rate and conversion rate. Use group totals to calculate clicks divided by impressions and orders divided by clicks where those counts are comparable. Mark missing or zero denominators as unavailable.
3. Turn important shopper intents into primary-image hypotheses [Source 2, 06:30]. Consider viewing angle, ingredient visibility, color or product use [Source 3, 04:30]. Explore showing or removing packaging [Source 3, 05:00]. Keep any displayed metric on the product packaging [Source 3, 04:30] and avoid adding it as an image overlay [Source 3, 05:00]. With the user: choose two changes, one per candidate. For each, record the target intent, supporting evidence, visual change and expected effect on clicks or conversions. Use only verified product details and check the applicable category rules before proceeding.
4. In Gemini on the phone, switch from Fast to Thinking with 3 Pro if that option is present [Source 4, 02:00]. Take real-world phone photos to capture scale and how light interacts with the material [Source 5, 05:00]. Vary angle and distance as in the four-photo diffuser example [Source 4, 05:00]. Include a hand or familiar object for scale and show controls and ports clearly [Source 4, 03:00]. With the user: assemble a reference set covering the whole product, another angle, a scale comparison and the hardest detail to reproduce. Identify which objects are for reference only.
5. Check that small engravings are legible, then use Gemini’s lower-left plus button to attach the reference photos [Source 4, 05:30]. Start with a brief request for a clean rendering suitable for the Amazon primary image [Source 4, 06:00]. With the user: generate a base rendering, then create candidates B and C from the agreed changes. Keep the current image as A. If working in text, write a separate brief for each candidate specifying the view, visible features and details to preserve.
6. Zoom in to inspect surface texture and button markings [Source 4, 06:30]. Pay particular attention to tiny label text [Source 6, 00:30]. Ask for corrections or supply fresh angles when details are wrong [Source 4, 07:00]. If the conversation drifts, download the latest image and upload it into a new chat [Source 4, 08:00]. With the user: compare each candidate with the references, list mismatches and correct them. Restart from the most recent accurate version if edits introduce new errors. Hold back any candidate with unresolved discrepancies.
7. Prepare the primary-image alternatives for split testing [Source 1, 00:30]. Evaluate both click-through and conversion rates because the image can change which shoppers click [Source 3, 03:30]. With the user: prepare separate A versus B and A versus C comparisons. Give each image a scorecard row with its hypothesis, test dates, impressions, clicks, orders, both rates and a decision. When comparable results arrive, explain any trade-off between the rates and mark uncertain findings as inconclusive.

## Checks / done criteria

- The intent table shows where its figures came from, and provisional assumptions are visibly marked.
- Each candidate has a distinct visual change linked to an identifiable shopper need and a measurable prediction.
- The user can verify the variation, included items, proportions, material, markings and packaging against the real product. No reference props or invented claims appear in the finished image.
- The user has checked the applicable Amazon primary-image requirements. Any unresolved issue is recorded before testing.
- Deliver A, B and C or clearly labeled production briefs, plus the scorecard. Distinguish planned tests from completed experiments.
- Image generation may require paid access and repeated corrections. Performance gains are uncertain, and more clicks can coincide with fewer purchases per click.

## Sources

1. [I Replaced EVERY Amazon Software Tool with Claude AI](https://www.youtube.com/watch?v=_r6_rs-MbQk&t=30s)
   - [00:30](https://www.youtube.com/watch?v=_r6_rs-MbQk&t=30s) — The described workflow uses paid and organic data to develop an image for split testing.
   - [05:00](https://www.youtube.com/watch?v=_r6_rs-MbQk&t=300s) — Searches with different wording can be grouped by shared shopper intent, illustrated with calming, relaxing and nighttime teas.
2. [Claude for Amazon PPC: How to Automate Your Ads in 2026](https://www.youtube.com/watch?v=pftOkU52uXo&t=120s)
   - [02:00](https://www.youtube.com/watch?v=pftOkU52uXo&t=120s) — Start a search term report through sponsored ad reports in the Amazon advertising console.
   - [02:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=150s) — The demonstration selects Sponsored Products, uses a 60-day range and generates and downloads the report.
   - [03:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=210s) — The same keyword can appear separately across campaigns and needs consolidation for an overall view.
   - [06:00](https://www.youtube.com/watch?v=pftOkU52uXo&t=360s) — Compare click-through and conversion performance for groups of searches representing different shopper needs.
   - [06:30](https://www.youtube.com/watch?v=pftOkU52uXo&t=390s) — Use important shopper intents to form a hypothesis about an alternative primary image.
3. [Using Claude to Make my Amazon Product Images (2026 Tutorial)](https://www.youtube.com/watch?v=SOaXUiLyx2M&t=210s)
   - [03:30](https://www.youtube.com/watch?v=SOaXUiLyx2M&t=210s) — A primary image may affect both clicks and conversions by attracting different shoppers.
   - [04:30](https://www.youtube.com/watch?v=SOaXUiLyx2M&t=270s) — Image ideas include ingredients, color, angle and product use. A displayed metric belongs on the packaging itself.
   - [05:00](https://www.youtube.com/watch?v=SOaXUiLyx2M&t=300s) — Avoid stamping a metric onto the image. Packaging can be shown alongside the product or removed from the composition.
4. [Nano Banana Pro for Product Photography (Step by Step 2027 Guide)](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=120s)
   - [02:00](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=120s) — The demonstrated Gemini setting changes Fast to Thinking with 3 Pro.
   - [03:00](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=180s) — Show controls, engravings, display and ports, and provide a hand or familiar object as a scale reference.
   - [05:00](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=300s) — The diffuser example uses four phone photos with varied angles and distances.
   - [05:30](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=330s) — Make button engravings clear and attach the four references through Gemini’s lower-left plus button.
   - [06:00](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=360s) — Begin with a short request for a clean Amazon primary-image rendering.
   - [06:30](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=390s) — Zooming in reveals details such as ceramic grain and button engravings.
   - [07:00](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=420s) — Ask for adjustments, restart or take photos from new angles if the rendering is inaccurate.
   - [08:00](https://www.youtube.com/watch?v=12pQ0W2bCDE&t=480s) — When a conversation drifts, the latest image can be downloaded and uploaded into a fresh chat.
5. [I gave GPT-6 Astra ONE Product Photo- It Built All This](https://www.youtube.com/watch?v=HoxQqMTw_gA&t=300s)
   - [05:00](https://www.youtube.com/watch?v=HoxQqMTw_gA&t=300s) — Real-world phone photographs convey scale, size and how light falls on the material.
6. [Google Nano Banana Pro SECRETS for E-commerce and Product Graphics](https://www.youtube.com/watch?v=bwQN1BXtgwg&t=30s)
   - [00:30](https://www.youtube.com/watch?v=bwQN1BXtgwg&t=30s) — A product label containing extensive tiny text made the image-generation example more difficult.

Curated from Chris Rawlings's public work. Not affiliated with or endorsed by Chris Rawlings.
