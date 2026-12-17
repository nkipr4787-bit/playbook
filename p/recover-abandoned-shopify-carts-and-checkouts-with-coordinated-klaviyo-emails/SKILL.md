---
name: recover-abandoned-shopify-carts-and-checkouts-with-coordinated-klaviyo-emails
description: "Use this skill to audit Shopify abandonment triggers and build coordinated Klaviyo email sequences. Configure recovery timing, eligibility filters, personalized product displays and recovery links, then verify both flows in preview."
---

# Recover abandoned Shopify carts and checkouts with coordinated Klaviyo emails

## Purpose

Build separate Shopify cart and checkout recovery flows in Klaviyo so shoppers who leave at either stage can resume their purchase. [Source 1, 01:30] Give each flow four emails [Source 1, 04:30] that address purchase objections. [Source 1, 04:00] Use the templates' dynamic product sections [Source 1, 14:00] to show abandoned items in the graphic emails [Source 1, 05:30] [Source 1, 09:30] and carry the preceding email's recovery address into the text-only emails. [Source 1, 22:00] [Source 1, 22:30] Stop outdated cart reminders [Source 1, 16:30] and remove purchasers from checkout recovery. [Source 1, 24:00]

## When to use

- Use for a Shopify store with access to Klaviyo Metrics and the Shopify integration settings. [Source 1, 02:30] [Source 1, 03:00]
- Use Klaviyo's flow templates and email editor to build the sequences. [Source 1, 14:00] [Source 1, 18:00] Figma is an optional design tool. [Source 1, 17:30]
- Have product information and likely purchase objections available [Source 1, 04:00] along with brand imagery, [Source 1, 18:00] social proof, FAQs [Source 1, 09:30] and the customer support page. [Source 1, 21:00]

## Intake questions

1. Which Shopify store and Klaviyo account should I work in, and what access do I have to their integration, metrics and flows?
2. Should cart recovery cover all products or specific items, and how should shoppers re-enter checkout recovery?
3. What product information, purchase objections, FAQs, customer testimonials, founder identity and support page should the emails use?
4. What discount, code, eligibility and expiration should I use, if any, and when should I introduce it?
5. What brand assets and designs are available, should I use Klaviyo or Figma, and do you have time for distinct cart and checkout creatives? Does the brand use SMS?

## Branching plan based on answers

- If a flow labeled abandoned cart uses Checkout Started, classify it as checkout recovery. Shoppers who only reach the cart do not trigger it. [Source 1, 02:00]
- If Shopify Added to Cart is missing from Metrics, disable the Klaviyo integration in Shopify and re-enable it. [Source 1, 03:00]
- If cart recovery applies only to particular items, add the corresponding trigger filters. Otherwise, the creator typically leaves the standard trigger settings in place. [Source 1, 15:30]
- If time is limited, reuse the same email content across both flows. If time permits, vary at least the imagery. [Source 1, 12:30] Keep each flow's own dynamic sections and links in either case. [Source 1, 24:30]
- If the first email is customized for non-buyers and the brand offers 10% off a first order, it can include that offer. The creator otherwise recommends holding back the initial discount. [Source 1, 07:00]
- If considering a discount in email two, it can be deferred or limited to non-buyers. [Source 1, 08:00] The creator prefers introducing the discount in email 3 [Source 1, 12:00] and also allows trying that email without a discount. [Source 1, 09:00]
- If the product needs substantial explanation, email two can use longer text with branded imagery and a footer. [Source 1, 08:30] A/B test this against a personal email that looks native to the inbox. The longer version can answer FAQs before presenting the product. [Source 1, 09:00]
- If designing directly in Klaviyo, use the editor's text boxes. [Source 1, 18:00] If using Figma, slice and export the design for upload into Klaviyo. [Source 1, 19:30]
- If building email-only checkout recovery, remove the SMS branch on the template's Yes path. [Source 1, 23:30]
- For checkout, re-entry can be allowed or disallowed. The creator usually allows it or may add a delay of one day to accommodate mistakes. [Source 1, 24:00]

## Step-by-step actions

1. Inspect each existing flow's actual trigger. [Source 1, 02:00] Find Shopify Added to Cart in Klaviyo Metrics for cart recovery. [Source 1, 02:30] Restore the integration if that metric is missing. [Source 1, 03:00] Keep cart and checkout recovery separate even when their wording is similar. [Source 1, 03:30]
2. Identify why shoppers might leave and address those objections throughout the sequence. [Source 1, 04:00] Plan four emails [Source 1, 04:30] alternating graphic, text, graphic and text formats. [Source 1, 12:00] Make email one a low-pressure reminder with an easy way to resume shopping. [Source 1, 04:30] Show the actual abandoned product in a dynamic block and briefly introduce it. [Source 1, 05:30] Add a return-to-cart button, address a likely objection, explain the product and offer another route back to the cart. [Source 1, 06:00] The creator's first example uses risk-reversal icons and information about how the product is made. [Source 1, 06:00] Another uses an infographic and a support section. [Source 1, 06:30]
3. Write email two as a personal text reminder from the founder and try to include social proof. [Source 1, 07:00] Use a real person's sender identity and a friendly sign-off. [Source 1, 07:30] Include a couple of relevant points, offer help and link to order completion. [Source 1, 08:00] For email three, add more product education. Put any discount and code at the top, followed by the dynamic product block and social proof or FAQs. [Source 1, 09:30] The creator's scrubs example features 15% off, an order-completion action, the product block, a testimonial and education. [Source 1, 10:00] An alternative uses an infographic to address FAQs. [Source 1, 10:30] Write email four as a personal founder note reminding shoppers of the discount and offering help with remaining questions. [Source 1, 10:30] One example emphasizes a 15% discount expiring at midnight, bolds the offer and links to order completion. [Source 1, 11:00] Brand-specific messaging can also be A/B tested. [Source 1, 11:30]
4. Create the cart flow first in Klaviyo. [Source 1, 13:30] Replace the template's 4-hour initial delay and subsequent 20-hour delay. [Source 1, 14:30] Add the remaining delay and email actions. Set the first wait to 30 minutes and each subsequent wait to 1 day, ending the flow after email four. [Source 1, 15:00]
5. Allow cart re-entry and apply any item-specific trigger filters. [Source 1, 15:30] Require Checkout Started zero times since flow entry, Placed Order zero times since flow entry and Added to Cart zero times since flow entry. [Source 1, 16:00] Turn off Smart Sending's option to skip recently emailed profiles on cart reminders. Its demonstrated exclusion window is 16 hours. [Source 1, 16:30]
6. Preview the cart template's existing dynamic block and retain its event formulas. [Source 1, 17:30] For a Klaviyo design, upload and size the logo at the top, [Source 1, 18:00] add a headline that can be bold and centered, [Source 1, 18:30] then add a subheading and supporting copy or social proof. Use the template's dynamic cart address on every recovery button and clickable recovery element. [Source 1, 19:00] For Figma designs, export slices and insert image blocks in Klaviyo. [Source 1, 19:30] Upload the top slice, link its button and retain the dynamic section. Keep slices small enough to avoid slow loading. [Source 1, 20:00] Duplicate and replace image blocks for the remaining design and support section. [Source 1, 20:30] Link the support section to the support page. [Source 1, 21:00]
7. For personal emails, open the three-button menu, select Change Template, return to Change Template and choose Text Only. Enter the personal copy. [Source 1, 22:00] Copy the recovery address from the preceding email and insert it into the order-completion action so it returns the shopper to their product. Repeat the creative and upload process for the remaining cart emails. [Source 1, 22:30]
8. Create a separate checkout flow from Abandoned Checkout Reminders. [Source 1, 23:00] Select the standard template, remove the SMS Yes path for email-only recovery, use Checkout Started as the trigger and retain Placed Order zero times as the sole profile filter. [Source 1, 23:30] Apply the chosen checkout re-entry setting and the same timing as the cart sequence. [Source 1, 24:00] Preserve the checkout template's own event properties, dynamic product section and checkout URL. Preview against a customer event. [Source 1, 24:30] Add the checkout email content using the same strategy. [Source 1, 25:00]

## Checks / done criteria

- Confirm cart recovery uses Shopify Added to Cart [Source 1, 02:30] and checkout recovery uses Checkout Started. [Source 1, 23:30] A cart page visit alone does not trigger Checkout Started. [Source 1, 02:00]
- Confirm the first reminder follows a 30-minute wait and the remaining reminders each follow a 1-day wait, with the sequence ending after the final email. [Source 1, 15:00] Apply the same timing to checkout. [Source 1, 24:00]
- Check the cart profile filters before subsequent sends. Klaviyo removes a shopper who no longer meets them. [Source 1, 16:00] Starting checkout, placing an order or adding another item ends the current cart sequence, allowing the latest cart addition to govern recovery. [Source 1, 16:30] A purchase also ends checkout recovery. [Source 1, 24:00]
- Verify that Smart Sending is off for cart reminders. [Source 1, 16:30] Otherwise, a campaign received earlier that day could suppress the recovery email. [Source 1, 17:00]
- Confirm the cart preview shows the abandoned product's image and title. [Source 1, 17:30] Preview the assembled email with the dynamic item in place. [Source 1, 20:30] Check all links, including the support-page destination. [Source 1, 21:00] Verify that personal emails use the preceding email's dynamic recovery address. [Source 1, 22:30]
- Do not duplicate the cart flow directly into checkout. [Source 1, 24:00] Confirm the checkout template retains its distinct properties and checkout URL and that its preview shows the selected customer's product. [Source 1, 24:30]

## Sources

1. [How to Build a High Converting Abandoned Cart and Checkout Flow \[Updated for 2026\]](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=90s)
   - [01:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=90s) — Cart abandonment happens after adding an item and leaving, while checkout abandonment happens after proceeding to checkout and leaving.
   - [02:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=120s) — The demonstrated cart-labeled flow actually listens for Checkout Started and misses shoppers who remain at the cart stage.
   - [02:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=150s) — Inspect Klaviyo Metrics for Shopify Added to Cart and use that event for the cart flow.
   - [03:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=180s) — When Added to Cart is missing, disable and re-enable the Klaviyo integration in Shopify.
   - [03:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=210s) — Build distinct cart and checkout flows with different triggers even if they share content.
   - [04:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=240s) — Identify prospective buyers' reasons for leaving and address those objections in follow-up emails.
   - [04:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=270s) — Use four emails. Begin after 30 minutes with a gentle reminder, education and a simple way to resume shopping, generally without a discount.
   - [05:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=300s) — Wait a day between subsequent emails. The creator reports better abandonment conversions with daily sending in their tests.
   - [05:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=330s) — The first graphic email should show the actual abandoned item dynamically and briefly introduce the product.
   - [06:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=360s) — The example includes a return button, a response to a suspected price objection, product education, risk-reversal icons, manufacturing details and another cart action.
   - [06:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=390s) — Another first-email example explains product differences through an infographic and includes customer support.
   - [07:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=420s) — A 10% first-order discount can appear immediately for a non-buyer audience. Email two follows one day later as a personal founder reminder with social proof.
   - [07:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=450s) — A named sender and personal sign-off make the text email feel like a message from an individual.
   - [08:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=480s) — Email two can defer a discount or restrict it to non-buyers. Include a few relevant points, support and an order-completion action.
   - [08:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=510s) — The creator recommends a personal sender and allows a longer branded text email for products needing extensive explanation.
   - [09:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=540s) — A/B test branded long-form copy against an inbox-style personal message. FAQs can precede the product section. The creator prefers introducing a discount in email three but allows testing without one.
   - [09:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=570s) — Email three should provide more education, with any discount code at the top, a dynamic item block and social proof or FAQs.
   - [10:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=600s) — The scrubs example uses 15% off, urgency, an order-completion action, the dynamic product, a testimonial and education.
   - [10:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=630s) — An infographic can answer FAQs. The creator prefers discount-led content with social proof and recommends a founder-written text reminder with support for email four.
   - [11:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=660s) — One final email emphasizes a 15% offer expiring at midnight, highlights the discount in bold, links to order completion and offers help.
   - [11:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=690s) — Final reminders can reflect brand-specific values, and those additions can be A/B tested.
   - [12:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=720s) — The recommended sequence alternates graphic and text emails, starting with graphic and introducing the discount in email 3.
   - [12:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=750s) — Reuse identical emails when short of time. When possible, distinguish the flows by changing at least their imagery.
   - [13:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=810s) — Start implementation by creating the cart flow in Klaviyo from a template.
   - [14:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=840s) — The Shopify Added to Cart reminder and standard abandoned checkout templates supply their respective dynamic product sections.
   - [14:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=870s) — The cart template initially has a 4-hour wait, an email, a 20-hour wait and another email. The replacement schedule starts after 30 minutes.
   - [15:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=900s) — Add delay and email actions to make the full sequence. Set the initial delay to 30 minutes and each remaining delay to 1 day, then end after the final email.
   - [15:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=930s) — Allow cart re-entry. Trigger filters can restrict recovery to particular items, though the creator typically retains standard settings.
   - [16:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=960s) — Require zero occurrences of Checkout Started, Placed Order and Added to Cart since flow entry. Klaviyo evaluates profile eligibility before subsequent sends.
   - [16:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=990s) — Checkout, purchase or a later cart addition ends the current cart sequence. The latest cart event should govern recovery. Disable Smart Sending's 16-hour recent-email exclusion.
   - [17:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1020s) — A campaign sent earlier in the day can cause Smart Sending to suppress an otherwise relevant cart reminder.
   - [17:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1050s) — Design in Klaviyo or Figma. The template's event formulas populate the abandoned product's image and title in preview.
   - [18:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1080s) — Klaviyo text boxes support direct editing. The demonstrated design begins with an uploaded, resized brand logo.
   - [18:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1110s) — Add a headline and optionally adjust its size, weight and alignment.
   - [19:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1140s) — Add a subheading and supporting content. Apply the template-provided dynamic cart address to clickable recovery elements.
   - [19:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1170s) — Slice a prepared Figma design, export the images and insert image blocks in Klaviyo.
   - [20:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1200s) — Upload the top slice, add its button link and retain the dynamic block. Oversized slices can load slowly.
   - [20:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1230s) — Duplicate and replace image blocks for remaining sections, including support, and preview the assembled email's dynamic item.
   - [21:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1260s) — Check links throughout the finished email and direct the support section to the brand's support page.
   - [22:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1320s) — Use the three-button menu and Change Template controls to select Text Only, enter the personal copy and retrieve the preceding email's link.
   - [22:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1350s) — Insert the prior email's dynamic link into the text email's recovery action. Repeat the creative and upload process for the remaining emails.
   - [23:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1380s) — After the cart flow, create checkout recovery from the abandoned checkout reminder template.
   - [23:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1410s) — Use the standard template and remove its SMS Yes path for email-only recovery. Checkout Started is the trigger and Placed Order zero times is the profile filter.
   - [24:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1440s) — Purchase ends checkout recovery. Re-entry can be allowed or disallowed, with an optional delay of one day. Apply the cart timing while avoiding direct duplication because the dynamic sections differ.
   - [24:30](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1470s) — Keep the checkout-specific event properties and checkout URL. The template preview selects a customer and should display that customer's product.
   - [25:00](https://www.youtube.com/watch?v=fSXLkDEb0Fk&t=1500s) — Add the checkout content using the same overall email strategy while retaining the different trigger, dynamic sections and links.

Curated from Max Sturtevant's public work. Not affiliated with or endorsed by Max Sturtevant.
