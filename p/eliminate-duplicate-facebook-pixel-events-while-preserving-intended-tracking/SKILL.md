---
name: eliminate-duplicate-facebook-pixel-events-while-preserving-intended-tracking
description: "Use this skill to investigate duplicate Facebook Pixel events across Google Tag Manager, website code, native integrations and Shopify custom pixels. Trace the duplicate to its source, apply the corresponding fix and check the intended tracking behavior."
---

# Eliminate duplicate Facebook Pixel events while preserving intended tracking

## Purpose

Identify the implementation responsible for duplicate pixel events and remove the redundant tracking source [Source 1, 00:00]. Preserve the existing intended tracking [Source 1, 10:00]. For the demonstrated GTM add-to-cart issue, establish that the intended tag records only one event [Source 1, 02:30].

## When to use

- Use when duplicate pixel tracking has already been identified [Source 1, 00:00]. The demonstration uses Facebook Pixel, but the same approach can apply to Google Analytics, Twitter or X, TikTok and other website pixels [Source 1, 00:00].
- For the GTM investigation, use Google Tag Manager Preview, the website URL and a product page [Source 1, 00:30].
- Use browser developer tools to investigate additional containers [Source 1, 03:00] and pixel network requests [Source 1, 09:00].
- Depending on the implementation, use access to the additional GTM container [Source 1, 04:00], website theme code or development team [Source 1, 05:00], a Chrome extension for searching theme code [Source 1, 06:30], integration settings and a Facebook account [Source 1, 08:00], or Shopify Customer Events [Source 1, 08:30].

## Intake questions

1. What is the website URL, and which platform does it use?
2. Which Facebook pixel ID and event are experiencing duplicate tracking?
3. Which tracking implementation and GTM container should remain active?
4. Which GTM containers, website code, integration settings and Shopify Customer Events can you access and modify?
5. Which native integrations or apps are currently sending data to the pixel?

## Branching plan based on answers

- If another Facebook tag serves a different pixel, ignore that tag [Source 1, 01:30]. If the same intended pixel fires again on another data layer event, inspect its GTM tag [Source 1, 01:30].
- If the same tag has two triggers causing duplicate tracking, remove the redundant trigger and save [Source 1, 02:00].
- If an additional GTM container is accessible, inspect its pixel configuration [Source 1, 04:00]. If its tags duplicate existing tracking, pause those tags and publish [Source 1, 04:30]. If the redundant container is inaccessible, remove its installation code from the website [Source 1, 04:30].
- If the website uses WordPress, another platform or a headless implementation, the development team can check for additional GTM installation code [Source 1, 05:00].
- If hardcoded pixel code causes a second firing, remove it yourself or have the development team remove it [Source 1, 06:00]. If its location is known, remove it directly [Source 1, 06:30]. If its location is unknown or you want to find other instances, search the theme with a Chrome extension [Source 1, 06:30].
- If Shopify has the Facebook and Instagram sales channel, inspect it [Source 1, 07:30]. Whether or not that channel is installed, other apps may send data to the same pixel ID [Source 1, 07:30]. If an integration duplicates tracking, remove the app or disable tracking [Source 1, 08:00].
- If a Shopify custom pixel is responsible for the duplicate, delete or disable that custom pixel and retain the existing tracking [Source 1, 10:00].

## Step-by-step actions

1. **Reproduce the GTM issue.** Enter the website URL in GTM Preview and open any product page [Source 1, 00:30]. Keep Preview active, add the product to the cart and select the add-to-cart data layer event in GTM [Source 1, 01:00]. The demonstration shows two Facebook tags firing [Source 1, 01:00]. Identify the main add-to-cart tag, disregard the tag belonging to another pixel and inspect the other data layer event for a second firing of the intended pixel [Source 1, 01:30].
2. **Correct duplicate GTM triggers.** Open the affected tag and scroll to its triggering section [Source 1, 02:00]. In the demonstrated workspace, two triggers activate the same tag [Source 1, 02:00]. Remove the redundant trigger, save and preview the changes again [Source 1, 02:00]. Open the same or another product page, add the product to the cart and inspect both data layer events [Source 1, 02:30].
3. **Investigate an additional GTM container.** Open developer tools from the browser's three-dot menu [Source 1, 03:00]. Filter the Network panel for `gtm.js` and refresh the page [Source 1, 03:30]. Compare the container IDs with the main container, bearing in mind that the creator usually sees only one container value [Source 1, 03:30]. If accessible, open the additional container and inspect its Facebook tracking destination pixel ID [Source 1, 04:00]. Pause tags that duplicate existing tracking and publish the changes [Source 1, 04:30].
4. **Remove an inaccessible redundant container.** Locate the container installation code in the website theme [Source 1, 04:30]. In the Shopify example, open Online Store and locate the additional GTM snippet in the theme Liquid file [Source 1, 05:00]. Remove the snippet [Source 1, 05:00] and save to stop that container from firing [Source 1, 05:30]. For WordPress, other platforms or headless websites, the development team can check for additional GTM code [Source 1, 05:00].
5. **Locate hardcoded tracking.** Right-click the website, open the page source and use Control F or Command F [Source 1, 05:30]. Search for the target pixel ID and inspect the highlighted code to determine whether it fires the pixel a second time [Source 1, 06:00]. The demonstration finds one page-source result [Source 1, 06:00]. Remove the offending code directly or through the development team [Source 1, 06:00]. When its location is unknown or other instances need locating, search Shopify theme files with a Chrome extension using the pixel ID or the word Facebook [Source 1, 06:30]. The example returns two matches, and the creator opens the theme Liquid file and removes the matching implementation [Source 1, 06:30]. Save the change [Source 1, 07:00].
6. **Investigate native integrations.** Check whether a native integration uses the same pixel as GTM or another existing implementation [Source 1, 07:00]. In Shopify, open Sales Channels and select Facebook and Instagram if installed [Source 1, 07:30]. Inspect the Apps section for other integrations that may send data to the same pixel ID [Source 1, 07:30]. Open the integration settings and identify the active Facebook Pixel option and its destination [Source 1, 08:00]. For duplicate tracking, remove the app or disable tracking [Source 1, 08:00]. The demonstrated alternative is to select Change, log into Facebook and disable tracking [Source 1, 08:00].
7. **Trace a Shopify custom pixel.** Open Shopify Settings and locate Customer Events, where custom pixels can fire website events [Source 1, 08:30]. The demonstration uses a basic page-view event sent to a dummy Facebook pixel [Source 1, 09:00]. On the website, filter the developer tools Network panel by the suspected Facebook pixel ID [Source 1, 09:00]. Select the corresponding event request, open Initiator and scroll to the last line [Source 1, 09:30]. Copy the unique Shopify web pixel ID shown there, which is 93 487 329 in the example [Source 1, 09:30].
8. **Match and remove the Shopify duplicate.** Return to Shopify Customer Events, right-click the page and select Inspect [Source 1, 10:00]. In Elements, use Control F or Command F and paste the copied custom pixel ID [Source 1, 10:00]. Identify the highlighted custom pixel responsible for the duplicate, then disable or delete it while retaining the existing tracking [Source 1, 10:00].

## Checks / done criteria

- Two Facebook tags on the same data layer event do not establish duplicate tracking when they serve different pixels [Source 1, 01:00] [Source 1, 01:30]. Check whether the intended pixel also fires on another data layer event [Source 1, 01:30].
- If GTM Preview stops working during the retest, reopen it [Source 1, 02:30].
- For the GTM trigger correction, confirm that adding the product to the cart produces only one recorded firing of the intended tag [Source 1, 02:30] and that the other data layer event no longer shows the duplicate add-to-cart firing [Source 1, 03:00].
- An additional GTM container can run its own tags on the website [Source 1, 04:00]. Establish whether its tracking duplicates the existing implementation before pausing its tags [Source 1, 04:30].
- For hardcoded tracking, establish that the matching code causes the second pixel firing [Source 1, 06:00]. In the demonstration, no other instances remain after removal and saving [Source 1, 07:00].
- For native integrations, check the destination of the active Facebook Pixel setting [Source 1, 08:00] against the pixel already used by the existing implementation [Source 1, 07:00].
- For Shopify custom pixels, use the unique web pixel ID from the request's Initiator [Source 1, 09:30]. The matching Customer Events entry should be highlighted when that ID is searched in Elements [Source 1, 10:00]. Disable or delete the duplicate while keeping the existing tracking [Source 1, 10:00].

## Sources

1. [How To Fix Duplicate Pixel Tracking (5 Methods - 2025 Easiest Guide)](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=0s)
   - [00:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=0s) — The creator presents five fixes selected by issue type and explains that the Facebook Pixel demonstration can apply to other website pixels.
   - [00:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=30s) — Start GTM Preview with the website URL and navigate to a product page to investigate duplicate add-to-cart tracking.
   - [01:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=60s) — Add the product to the cart while Preview is active and inspect the add-to-cart data layer event, where two Facebook tags appear.
   - [01:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=90s) — Disregard the tag serving another pixel and identify the intended pixel firing a second time on another data layer event.
   - [02:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=120s) — The demonstration tag has two triggers. Remove the redundant trigger, save and preview the change.
   - [02:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=150s) — Repeat the cart action on the same or another product page, reopen Preview if necessary and inspect both events for only one intended tag firing.
   - [03:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=180s) — The second data layer event no longer produces the duplicate. Another GTM container is a possible cause, investigated through developer tools.
   - [03:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=210s) — Filter Network by gtm.js and refresh. The creator usually sees one container value but finds multiple container IDs in the demonstration.
   - [04:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=240s) — Tags in an additional container can run on the website. Open an accessible container and inspect its Facebook pixel destination.
   - [04:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=270s) — Pause duplicate tags and publish when the container is accessible, or remove the redundant installation code when inaccessible.
   - [05:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=300s) — The Shopify example locates the additional snippet through Online Store in the theme Liquid file. Other platforms or headless sites can involve the development team.
   - [05:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=330s) — Saving the snippet removal stops the additional container. To investigate hardcoded tracking, open page source and search with Control F or Command F.
   - [06:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=360s) — Search for the pixel ID and examine the matching code for a second firing. The example finds one result, removable directly or through developers.
   - [06:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=390s) — Remove known code directly or use a Chrome extension to locate occurrences by pixel ID or Facebook keyword. The example finds two matches and removes the theme implementation.
   - [07:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=420s) — Save the hardcoded removal. The creator reports no other instances and introduces native integrations using the same pixel as existing tracking.
   - [07:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=450s) — Inspect Shopify's Facebook and Instagram sales channel when present and look for other apps potentially using the same pixel ID.
   - [08:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=480s) — Check the active integration's pixel destination and remove the app or disable tracking, including through Change and Facebook login.
   - [08:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=510s) — Shopify Settings contains Customer Events, where custom pixels can fire website events independently of hardcoded tracking.
   - [09:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=540s) — The example uses a dummy Facebook pixel receiving page views. Filter Network requests by the suspected Facebook pixel ID to locate its event.
   - [09:30](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=570s) — Inspect the request's Initiator last line and copy the unique Shopify web pixel identifier, demonstrated as 93 487 329.
   - [10:00](https://www.youtube.com/watch?v=qwHGKfk-PHw&t=600s) — Search the Customer Events page's Elements panel for the copied identifier using Control F or Command F. Disable or delete the highlighted duplicate custom pixel and keep existing tracking.

Curated from Analytics with Ahmed's public work. Not affiliated with or endorsed by Analytics with Ahmed.
