---
name: build-a-qualified-list-of-100-local-business-prospects
description: "Use Google Maps, Data Miner and Google Sheets to find local businesses, consolidate overlapping searches and manually assess suitability. Work with the user to produce a usable prospect list, flag uncertain businesses and identify any remaining sourcing gaps."
---

# Build a Qualified List of 100 Local Business Prospects

## Purpose

Help the user build a spreadsheet of distinct local businesses that fit their agency’s offer. Aim for approximately 100 qualified prospects unless the user chooses another target.

## When to use

Use this when the user has an agency offer and needs to identify potential local clients before outreach. It also works for cleaning and qualifying an existing collection of business listings.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. What agency service are you selling, and what industry are you targeting?
2. Which city or region should the search cover?
3. What makes a business suitable or unsuitable for your service, including size, location count and budget requirements?
4. Can you access Google Maps, Data Miner and Google Sheets, or do you already have listings or CSV files to share?
5. How many qualified prospects do you want, and how many would you like to review in this session?

## Branching plan based on answers

The branch rules and ‘With the user:’ tasks are this playbook’s adaptations, not the creator’s claims.

- **Starting from scratch:** Develop three local search categories and collect the first batch of listings.
- **Existing CSV or spreadsheet:** Inspect the available columns, identify missing information and resume at the import or cleanup stage.
- **Missing tools or browsing access:** Provide ready-to-use search terms and a copyable spreadsheet header. Ask the user to paste listings or website details, then clean and qualify those records in chat.
- **Independent businesses only:** Flag chains and businesses with multiple branches for exclusion. If larger businesses are eligible, assess them against the user’s actual criteria instead.
- **Uncertain suitability:** Separate questionable businesses into a Review group. Keep them outside the qualified count until the missing evidence is available.
- **Limited session size:** Return the reviewed batch, the remaining target and the next search to run.

## Step-by-step actions

1. Generate possible sub-niches with ChatGPT [Source 1, 05:00] and assess their relevance to the local market [Source 1, 05:30]. With the user: Produce a shortlist of services that local customers would search for and agree on the most relevant options.
2. Choose three sub-niches and search Google Maps using a service keyword paired with the location [Source 1, 06:00]. With the user: Write three exact search queries, run the first available search and inspect the resulting businesses for relevance.
3. Select a scraping recipe in the Data Miner browser extension [Source 1, 07:00], then use Advanced Scrape with next-page automation, set the run to 10 pages and download a CSV [Source 1, 07:30]. With the user: Guide the first extraction or inspect the supplied export and record the actual number of rows collected.
4. Create Google Sheets columns for contact name, business name, website, phone number, email, location and sub-niche, then use File → Import to load the CSV [Source 1, 08:00]. With the user: Map the imported columns to the spreadsheet, preserve available addresses and leave unknown contact details blank.
5. Change the Data Miner recipe if it returns ratings, reviews and categories but omits websites, and check the replacement for websites, phone numbers and addresses [Source 1, 08:30]. With the user: Compare the exported fields against the required information and replace an inadequate batch with the corrected import.
6. Collect another related search even when businesses overlap [Source 1, 09:00], then use Google Sheets Data → Data cleanup → Remove duplicates and indicate that the data has a header row [Source 1, 09:30]. With the user: Combine the batches, compare business names, websites and addresses before merging uncertain matches, preserve relevant sub-niches and report the before-and-after counts.
7. Review business websites manually for suitability [Source 1, 10:00], check for multiple showrooms [Source 1, 10:30] and consider website and contact details as informal clues about business size [Source 1, 11:30]. With the user: Assign Keep, Review or Exclude to each business in the agreed batch and record a short evidence-based reason. Treat budget as unknown unless supported by reliable information.
8. Aim for roughly 100 leads before outreach [Source 1, 10:00] and continue sourcing when the filtered list falls short [Source 1, 13:00]. With the user: Count the Keep records, calculate the gap against the agreed target and either process the next search or deliver the completed prospect table.

## Checks / done criteria

- Deliver a spreadsheet or copyable table containing the seven contact and business fields, plus status and qualification reason.
- Report raw rows, duplicates removed, unique businesses, Keep, Review and Exclude counts. The three status counts should equal the number of reviewed unique businesses.
- Confirm that each retained business matches the agreed geographic and service criteria and has a recorded reason for inclusion.
- Identify missing contact details and unresolved duplicate matches without inventing information.
- Report the qualified total against the target. If incomplete, provide the next search query and remaining number of prospects needed.
- Manual review takes time. Website appearance alone cannot establish revenue or purchasing capacity, and a qualified list does not guarantee sales.

## Sources

1. [Live SMMA Lead Generation & Outreach (FULL Walkthrough)](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=300s)
   - [05:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=300s) — Uses ChatGPT to suggest narrower service categories within home improvement.
   - [05:30](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=330s) — Evaluates suggested services against local market conditions and seasonal relevance.
   - [06:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=360s) — Recommends three initial sub-niches and demonstrates a Google Maps search combining kitchens with Norwich.
   - [07:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=420s) — Introduces the Data Miner browser extension and selects a scraping recipe.
   - [07:30](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=450s) — Uses Advanced Scrape, next-page automation and a 10-page setting before downloading a CSV.
   - [08:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=480s) — Creates seven lead database fields in Google Sheets and imports the downloaded CSV through File.
   - [08:30](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=510s) — Replaces a recipe that omitted websites with one returning websites, phone numbers and addresses.
   - [09:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=540s) — Adds a related bathroom-fitter search while anticipating overlap with existing listings.
   - [09:30](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=570s) — Uses Google Sheets duplicate removal with the header-row option and removes 32 records, leaving 132.
   - [10:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=600s) — Recommends around 100 leads before outreach and begins manually inspecting company websites.
   - [10:30](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=630s) — Excludes a large business after finding multiple showrooms on its website.
   - [11:30](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=690s) — Uses website platform, email provider and phone details as informal screening signals while cautioning against excessive filtering.
   - [13:00](https://www.youtube.com/watch?v=7BVt-AvJwNQ&t=780s) — Recommends continuing to build the prospect list beyond 100 leads despite using a smaller demonstration batch.

Curated from Jordan Platten's public work. Not affiliated with or endorsed by Jordan Platten.
