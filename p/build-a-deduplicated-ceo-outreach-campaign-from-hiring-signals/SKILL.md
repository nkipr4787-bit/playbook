---
name: build-a-deduplicated-ceo-outreach-campaign-from-hiring-signals
description: "Use LinkedIn job listings to identify companies whose hiring needs match your offer. Filter unsuitable employers, prevent repeat pitches, research their CEOs and prepare personalized emails that connect your solution to the advertised position."
---

# Build a deduplicated CEO outreach campaign from hiring signals

## Purpose

Identify companies hiring for a specific position and reach their decision-makers through a cold email sequence. [Source 1, 00:30] Build a company database that prevents repeat pitches across scraper runs. [Source 1, 03:00] Enrich the original records with prospect information and personalized openings, then queue the outreach campaign. [Source 1, 05:30]

## When to use

- Use a LinkedIn hiring search for a specific role, such as a sales development representative. [Source 1, 00:30] [Source 1, 01:00]
- Have access to an Apify scraping actor and its dataset. [Source 1, 02:00]
- Use Google Sheets or another database that can check existing company names and store new records. [Source 1, 03:00]
- Use OpenAI GPT4 mini or another AI model for relevance filtering. [Source 1, 03:30]
- Use Anymailfinder for email verification [Source 1, 01:30] and CEO enrichment, or a similar enrichment API. [Source 1, 04:00]
- Use Perplexity for prospect research [Source 1, 04:30] and an AI module for personalized openings. [Source 1, 05:00]
- Have an existing Instantly campaign ready to receive contacts. [Source 1, 05:30] Smartlead or another cold email service can also be used. [Source 1, 01:30]

## Intake questions

1. What LinkedIn job-search URL contains the position you want to target?
2. What must a job listing contain to be relevant to your offer?
3. Are you targeting small businesses using the fewer than 150 employees filter?
4. What solution can you offer for the hiring need, and how might it cost significantly less?
5. Which prospect database and existing cold email campaign should receive the results?

## Branching plan based on answers

- If the company has no website, exclude it. [Source 1, 02:30] If its website points to linkedin.com, exclude it because LinkedIn advertising listings can direct visitors to LinkedIn careers pages. [Source 1, 02:30]
- If targeting small businesses, you can restrict the results to companies with fewer than 150 employees. [Source 1, 02:30]
- If the database already contains the company name, stop processing that company. [Source 1, 03:00] Otherwise, add the new record. [Source 1, 03:00]
- If a newly recorded job lacks the requested characteristics, filter it out. [Source 1, 03:30] For relevant jobs, proceed to CEO enrichment. [Source 1, 04:00]
- If using the optional webhook, pass its URL with the enrichment request [Source 1, 04:00] and receive queued results in a second workflow. [Source 1, 04:30]
- If the prospect lookup returns information, use it to generate a customized opening. [Source 1, 04:30] [Source 1, 05:00]

## Step-by-step actions

1. Supply the LinkedIn job-search URL to the Apify scraper. [Source 1, 01:00] Run the actor and retrieve the dataset items from that run. [Source 1, 02:00]
2. Extract the employer name, website and job description [Source 1, 01:00], hiring requirements and compensation [Source 1, 01:30], company LinkedIn URL, logo and location. [Source 1, 02:00] Apply the website exclusions and the selected small-business filter. [Source 1, 02:30]
3. Search the database for the company name before adding anything. [Source 1, 03:00] For a new company, map the scraped fields into a record containing the company name, job title and tracking ID. [Source 1, 03:00]
4. Send only newly recorded jobs to GPT4 mini or the chosen AI model. [Source 1, 03:30] Evaluate whether each job contains the characteristics the user wants and remove irrelevant jobs from further processing. [Source 1, 03:30]
5. Use Anymailfinder to search specifically for CEOs operating at each qualifying company domain. [Source 1, 04:00] Pass the database row number, company name and campaign status with the request. [Source 1, 04:00] Include the webhook URL when using the demonstrated asynchronous workflow. [Source 1, 04:00]
6. In the webhook workflow, receive the queued enrichment results. [Source 1, 04:30] Send identifying information about each prospect to Perplexity for web research. [Source 1, 04:30] The demonstrated research returned information including the prospect's location and length of work experience. [Source 1, 05:00]
7. Feed the research into an AI module to generate a personalized opening. [Source 1, 05:00] The demonstrated opening drew on Molina's interest in diversity and digital talent [Source 1, 05:00] and her thought leadership about the future of technology. [Source 1, 05:30] Update the original database row with the prospect's full name, returned data, opening and link. [Source 1, 05:30]
8. Submit the contact through an HTTP request to the existing Instantly campaign, which was a test campaign in the demonstration. [Source 1, 05:30] Follow the personalized opening with the advertised position, explain how the proposed solution might address the hiring need for significantly less money, and describe what the solution would involve. [Source 1, 06:00]

## Checks / done criteria

- The retained listings have company websites that do not point back to linkedin.com. [Source 1, 02:30] When using the demonstrated small-business filter, retained employers have fewer than 150 employees. [Source 1, 02:30]
- Previously recorded company names do not proceed to another pitch when the scraper runs again. [Source 1, 03:00]
- Only new jobs undergo AI relevance evaluation, reducing unnecessary token consumption. [Source 1, 03:30]
- The original company row contains the prospect's full name, enrichment information, personalized opening and link. [Source 1, 05:30]
- The campaign has the personalized sequence queued for sending. [Source 1, 05:30] The message connects the employer's vacancy to the proposed solution and presents the potential cost reduction as a possibility. [Source 1, 06:00]

## Sources

1. [5 "BORING" AI Automations To Sell For $1.5K+ Each in 2025](https://www.youtube.com/watch?v=jBF48jNWPJE&t=30s)
   - [00:30](https://www.youtube.com/watch?v=jBF48jNWPJE&t=30s) — Identify employers hiring for a particular role, find their CEOs, founders or decision-makers, and add them to cold email outreach. The example concerns an SDR vacancy.
   - [01:00](https://www.youtube.com/watch?v=jBF48jNWPJE&t=60s) — Submit a LinkedIn job-search page URL to an Apify scraper to collect employer names, websites and job descriptions. SDR means sales development representative.
   - [01:30](https://www.youtube.com/watch?v=jBF48jNWPJE&t=90s) — Collect hiring requirements and compensation, store listing information in a spreadsheet, use Anymailfinder for email verification and research the decision-maker before outreach through Instantly or an alternative such as Smartlead.
   - [02:00](https://www.youtube.com/watch?v=jBF48jNWPJE&t=120s) — Run the actor with the LinkedIn URL and retrieve that run's dataset items, including company LinkedIn URLs, logos and locations. The demonstrated URL is hard-coded but replaceable.
   - [02:30](https://www.youtube.com/watch?v=jBF48jNWPJE&t=150s) — Exclude companies without websites and destinations on linkedin.com because advertising listings can redirect to LinkedIn careers pages. The creator uses fewer than 150 employees when targeting small businesses and stores records in Google Sheets.
   - [03:00](https://www.youtube.com/watch?v=jBF48jNWPJE&t=180s) — Check the database for an existing company name and stop processing matches to prevent repeated pitches across runs. Add new records by mapping the scraped fields, including company name, job title and tracking ID.
   - [03:30](https://www.youtube.com/watch?v=jBF48jNWPJE&t=210s) — Use GPT4 mini or another AI model to filter newly recorded jobs against the desired characteristics. Evaluating only new listings reduces token use.
   - [04:00](https://www.youtube.com/watch?v=jBF48jNWPJE&t=240s) — Search Anymailfinder or a similar enrichment API for CEOs at the company domain. Include row number, company name and campaign status, with an optional webhook URL for receiving results.
   - [04:30](https://www.youtube.com/watch?v=jBF48jNWPJE&t=270s) — A second workflow receives queued webhook results and sends identifying messages about each prospect to Perplexity for web research.
   - [05:00](https://www.youtube.com/watch?v=jBF48jNWPJE&t=300s) — Research can return the prospect's location and work history. An AI module turns the research into a personalized opening, illustrated by Molina's interest in diversity and digital talent.
   - [05:30](https://www.youtube.com/watch?v=jBF48jNWPJE&t=330s) — The example also references technology thought leadership. Update the earlier database row with the prospect's full name, returned information, opening and link. Send an HTTP request to a preconfigured Instantly test campaign that queues the personalized sequence.
   - [06:00](https://www.youtube.com/watch?v=jBF48jNWPJE&t=360s) — The automated email follows the personalized opening with the advertised position, a possible solution costing significantly less and an explanation of what that solution would involve.

Curated from Nick Saraev's public work. Not affiliated with or endorsed by Nick Saraev.
