---
name: build-separate-b2b-saas-prospect-lists-with-verified-emails
description: "Use this skill to qualify companies by their business category before searching for decision-makers. Find marketing executives and company leaders separately, retrieve their emails using CompanyEnrich person IDs, and verify available addresses with Instantly."
---

# Build separate B2B SaaS prospect lists with verified emails

## Purpose

Build prospect lists for a campaign whose primary targeting criterion is company type. [Source 1, 00:00] Qualify B2B SaaS companies before finding people within them. [Source 1, 01:00] Produce separate tables for CMOs and CEOs or founders [Source 1, 03:30] and verify retrieved email addresses with Instantly. [Source 1, 05:00]

## When to use

- Use this workflow when the campaign targets a particular type of company [Source 1, 00:00] and multiple decision-maker personas within those companies. [Source 1, 02:00]
- Use a company search view with industry, employee range and country filters. [Source 1, 00:30]
- Use CompanyEnrich API access [Source 1, 01:00] and an account that can submit company domains for enrichment. [Source 1, 01:30]
- Use separate contact tables [Source 1, 03:30] and Instantly for email verification. [Source 1, 05:00]
- Other people sources can supplement missing contacts [Source 1, 03:00] and other email providers can supplement missing addresses. [Source 1, 05:00]

## Intake questions

1. Which industry, employee range and country should define the initial company search?
2. Which job titles should be included in the CMO search and the separate CEO or founder search?
3. What access is available to your CompanyEnrich account and API?
4. What access is available to Instantly for email verification?
5. Which alternative people sources and email providers are available for missing results?

## Branching plan based on answers

- If the returned category string contains `B2B SaaS`, retain the company for the people search. Exclude results that fail this test, including the demonstrated B2C and B2B service-provider results. [Source 1, 02:00]
- If CompanyEnrich finds no people for a company, other sources can be used [Source 1, 03:00] in a waterfall to improve coverage. [Source 1, 03:30]
- If CompanyEnrich found the person, use its person ID alone for email discovery. [Source 1, 04:30]
- If an email is missing, other email providers can be used. [Source 1, 05:00]

## Step-by-step actions

1. Create a company search view using the supplied industry, employee range and country. The demonstrated search used software development, 11-50 employees and Poland. [Source 1, 00:30]
2. Create a CompanyEnrich API enrichment [Source 1, 01:00] and submit each company's domain to the `companies enrich` endpoint. Extract the categories from each response. CompanyEnrich usually returns classifications such as B2B, B2C, B2G, SaaS or media. [Source 1, 01:30]
3. Apply a formula that checks whether the category string contains `B2B SaaS`. Use the matching companies for the people searches. [Source 1, 02:00]
4. For the demonstrated first persona, chief marketing officer, [Source 1, 02:00] run a CompanyEnrich people search using each qualifying domain and the relevant job titles. [Source 1, 02:30] Retain returned person details such as name, social profiles and departments. [Source 1, 03:00]
5. Run a separate search for the second persona, CEO or founder. [Source 1, 02:30] Use the qualifying domains and relevant job titles [Source 1, 02:30] and supplement companies with no people found through other sources where available. [Source 1, 03:00]
6. Distribute the contacts into two tables, one for CMOs and the second for CEOs and founders. [Source 1, 03:30] Preserve the CompanyEnrich person ID returned for each person found in its database. [Source 1, 04:30]
7. Run the CompanyEnrich `search people email` enrichment across the CompanyEnrich contact rows, passing only the person ID. The lookup does not require the company name, domain, first name or last name. [Source 1, 04:30]
8. Verify retrieved addresses with Instantly. Apply the same email discovery and verification process to the CMO table. Other providers can supply missing email addresses. [Source 1, 05:00]

## Checks / done criteria

- Confirm company qualification using the category-string match for `B2B SaaS`. [Source 1, 02:00] The demonstrated software development search included companies outside that category. [Source 1, 01:00]
- Check that the CMO and CEO or founder results occupy separate tables. [Source 1, 03:30] The demonstrated search found only one CMO [Source 1, 02:30] and continued with the separate CEO or founder search. [Source 1, 03:00]
- Check that CompanyEnrich email lookups use the person's ID from its own database. [Source 1, 04:30]
- Check the Instantly verification results for retrieved emails. In the demonstration, CompanyEnrich found the majority of addresses and Instantly verified all the addresses checked. [Source 1, 05:00]

## Sources

1. [CompanyEnrich: 30M Companies, 170M Profiles for Lead Scoring](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=0s)
   - [00:00](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=0s) — The demonstrated ICP campaign begins with a hypothesis about the type of company to target.
   - [00:30](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=30s) — Find companies before people. The example company view filters for software development, 11-50 employees and Poland.
   - [01:00](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=60s) — The software development results include companies outside B2B SaaS, so the creator uses CompanyEnrich API enrichment to qualify them.
   - [01:30](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=90s) — Submit each domain to companies enrich and extract categories, which usually describe business and product classifications including B2B, B2C, B2G, SaaS and media.
   - [02:00](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=120s) — Test the category string for B2B SaaS to distinguish qualifying companies from B2C and B2B service providers. The example uses a CMO as the first persona.
   - [02:30](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=150s) — The second persona is CEO or founder. CompanyEnrich searches people by domain and relevant job titles. The example returned only one CMO.
   - [03:00](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=180s) — Person records include names, social profiles and departments. Search separately for CEOs or founders and use other sources where CompanyEnrich finds no people.
   - [03:30](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=210s) — Alternative sources can be used in a waterfall for coverage. The CEO search accepts multiple positions, and contacts are distributed between separate CMO and CEO or founder tables.
   - [04:30](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=270s) — Run the people-email lookup across the rows using only the CompanyEnrich database person ID, without company, domain or personal name fields.
   - [05:00](https://www.youtube.com/watch?v=z9QHNT8bO8Y&t=300s) — The example found most email addresses and verified all retrieved addresses with Instantly. The same process can be used for CMOs, and other providers can supply missing emails.

Curated from GTM & Outbound Systems - TMNKO's public work. Not affiliated with or endorsed by GTM & Outbound Systems - TMNKO.
