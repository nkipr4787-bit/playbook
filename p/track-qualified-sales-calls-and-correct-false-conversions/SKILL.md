---
name: track-qualified-sales-calls-and-correct-false-conversions
description: "Use this skill to build or correct a sales call funnel that reports qualified prospects to Ads Manager. It determines when to use confirmation-page pixel events and when to switch to qualifications verified by salespeople through the CRM. It also checks whether verified qualifications reach the results column promptly."
---

# Track Qualified Sales Calls and Correct False Conversions

## Purpose

Build a call funnel with separate destinations for qualified and unqualified applicants [Source 1, 03:30]. Configure conversion reporting through the confirmation-page pixel or salesperson-verified CRM records [Source 1, 07:00]. Return genuine qualifications to Ads Manager so the account can target similar prospects [Source 1, 07:30]. Evaluate the funnel financially using cost per qualified call [Source 1, 03:00].

## When to use

- Use this method for direct-response ads intended to generate sales call bookings [Source 1, 01:00].
- Have access to the funnel headline, video, application and scheduling tools, ideally Typeform integrated with Calendly [Source 1, 02:00].
- Have applicant destinations and salespeople available for follow-up [Source 1, 03:30].
- Have access to the advertising pixel and Ads Manager [Source 1, 04:30] and the funnel's financial model [Source 1, 03:00].
- For salesperson-verified reporting, have access to CRM deal stages that salespeople can update [Source 1, 05:00] and the Conversions API [Source 1, 05:30].

## Intake questions

1. What are you selling, and what qualifies someone for a sales call?
2. What direct-response ads, headline, video, application and scheduling tools do you currently use?
3. Where should qualified and unqualified applicants land, and which setters or closers handle each group?
4. Which pixel events are you optimizing for, are you operating at scale, and what specific feedback or end-of-day reports have salespeople provided about lead quality?
5. Which CRM and deal stages do you use, and what access is available to the pixel, Conversions API, Ads Manager results and call-funnel financial model?

## Branching plan based on answers

- If free to choose the application and calendar, prefer Typeform with Calendly [Source 1, 02:00]. Haynes reports that his clients with the lowest cost per qualified call use this combination [Source 1, 02:30]. If a client wants to use existing tools, test that alternative [Source 1, 02:30]. Other combinations have worked for some clients, including Typeform with ScheduleOnce or GoHighLevel [Source 1, 02:30].
- If an applicant qualifies, send them to the qualified confirmation page [Source 1, 03:00]. If they do not qualify, send them to a separate page, typically offering a downsell [Source 1, 03:30].
- For unqualified applicants, most organizations Haynes works with use setters to call them [Source 1, 03:30]. For the most qualified people who book directly into sales calendars, those organizations use setters and/or closers [Source 1, 03:30].
- Under ordinary pixel reporting, optimize for Schedule and/or Complete Registration [Source 1, 04:00]. At scale, Haynes generally uses both alongside cyclic campaigns [Source 1, 04:00].
- If salespeople repeatedly describe leads as unqualified, request more specific feedback, including end-of-day reports [Source 1, 30:00].
- If salespeople report that unqualified applicants are triggering the qualified confirmation-page pixel, stop sending all standard events through that pixel and connect the CRM through the Conversions API [Source 1, 04:30]. Have salespeople manually attribute genuine qualifications, ideally within a tight time frame, and return the data to the results column [Source 1, 07:30].
- If a salesperson confirms qualification after speaking with a prospect, use that qualification whether the person scheduled a call or only applied [Source 1, 05:30].

## Step-by-step actions

1. Use talking-head direct-response ads to attract call bookings [Source 1, 01:00]. Account for the risk of attracting unsuitable applicants [Source 1, 01:00].
2. Build the funnel page with a headline, video and application [Source 1, 02:00]. Integrate Typeform with Calendly as the preferred combination [Source 1, 02:00]. Test an existing alternative when the client wants to use it [Source 1, 02:30].
3. Use cost per qualified call in the funnel's financial model [Source 1, 03:00]. Create two applicant destinations, including a qualified confirmation page [Source 1, 03:00] and a separate page for unqualified applicants, typically with a downsell [Source 1, 03:30].
4. Retain unqualified applicants for follow-up [Source 1, 03:30]. Most client organizations have setters call these applicants and setters and/or closers call the most qualified direct bookings [Source 1, 03:30].
5. Normally optimize for Schedule and/or Complete Registration [Source 1, 04:00]. Generally use both at scale with cyclic campaigns [Source 1, 04:00]. Fire the selected standard events on the qualified confirmation page to signal qualification to Ads Manager [Source 1, 04:30].
6. When sales identifies unqualified applicants triggering that pixel, stop sending any standard event through the pixel and connect the CRM to the Conversions API [Source 1, 04:30]. Link the CRM deal stages and provide a distinct stage for qualified prospects [Source 1, 05:00]. Other possible stages include applied without scheduling, scheduled and no-show [Source 1, 05:00].
7. Have the salesperson move a prospect into the qualified stage after a conversation confirms qualification, whether the prospect scheduled or only applied [Source 1, 05:30]. Send that qualified record to Ads Manager through the Conversions API [Source 1, 05:30]. Have salespeople make the attribution manually, ideally within a tight time frame, and return the data to the results column [Source 1, 07:30].
8. When salespeople consistently report unqualified leads, ask them for more precise feedback, including end-of-day reports [Source 1, 30:00].

## Checks / done criteria

- Qualified applicants reach the confirmation page [Source 1, 03:00]. Unqualified applicants reach their separate destination and remain available for follow-up [Source 1, 03:30].
- Under pixel reporting, the qualified confirmation page sends the selected qualification events to Ads Manager [Source 1, 04:30]. Sales feedback identifying false qualifications triggers the switch away from standard pixel events [Source 1, 04:30].
- Both reporting routes can technically operate together [Source 1, 07:00]. In the false-qualification scenario, confirm that the pixel sends no standard events [Source 1, 04:30] and that the CRM reports prospects whose qualification a salesperson confirmed in conversation [Source 1, 05:30].
- Verify that manually attributed qualifications appear in the Ads Manager results column within as tight a time frame as possible [Source 1, 07:30]. CRM reporting introduces a slight delay [Source 1, 05:30]. Haynes says an empty results column causes the algorithm to rotate audiences until data arrives [Source 1, 06:00].
- Do not assume targeting requires 50 or 100 people before it responds [Source 1, 06:30]. Haynes reports that a couple of people appearing in the results column can influence targeting toward prospects with similar characteristics [Source 1, 06:30].
- Evaluate cost per qualified call in the funnel's financial model [Source 1, 03:00]. Haynes associates a lower cost per qualified call with greater profit in his clients' models [Source 1, 03:00].

## Sources

1. [The ONLY Guide You Need To Build Wildly Profitable VSL Call Funnels](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=0s)
   - [00:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=0s) — Jeremy Haynes identifies himself and introduces his call-funnel practices.
   - [01:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=60s) — Talking-head direct-response ads can generate call bookings, but attracting unsuitable applicants is a concern.
   - [02:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=120s) — The funnel contains a headline, video and application. Haynes prefers the integration between Typeform and Calendly.
   - [02:30](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=150s) — Haynes tests clients' alternative tools and reports successful exceptions involving ScheduleOnce or GoHighLevel. His clients with the lowest cost per qualified call use Typeform and Calendly.
   - [03:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=180s) — Haynes prefers the combination associated with lower cost per qualified call, which corresponds to greater profit in his financial models. The funnel generally has two destinations, including a qualified confirmation page.
   - [03:30](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=210s) — Unqualified applicants typically reach a downsell page and remain available for follow-up. Most client organizations use setters for unqualified leads and setters and/or closers for the most qualified direct bookings.
   - [04:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=240s) — Withholding automatic pixel reporting is uncommon. The usual optimization events are Schedule and/or Complete Registration, generally both at scale with cyclic campaigns.
   - [04:30](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=270s) — Confirmation-page events signal qualification to Ads Manager. When sales identifies unqualified applicants triggering the pixel, Haynes stops all standard pixel events and connects the CRM through the Conversions API.
   - [05:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=300s) — Salespeople move prospects between CRM deal stages. Applied without scheduling, scheduled and no-show are examples, alongside a distinct stage for qualified prospects.
   - [05:30](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=330s) — A salesperson can confirm genuine qualification after a conversation regardless of booking status. Qualified CRM records reach Ads Manager through the Conversions API with a slight delay.
   - [06:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=360s) — Haynes advises minimizing reporting delays because the advertising algorithm rotates audiences while the results column remains empty.
   - [06:30](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=390s) — Haynes disputes a 50- or 100-person requirement and reports that a couple of recorded conversions can influence targeting toward similar prospects.
   - [07:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=420s) — Pixel and salesperson-confirmed CRM reporting can technically coexist, although sales feedback usually motivates the move to CRM reporting.
   - [07:30](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=450s) — When apparently qualified prospects prove unqualified, salespeople should manually attribute genuine qualifications, ideally within a tight time frame, and return the data to the results column.
   - [30:00](https://www.youtube.com/watch?v=WEwwAvTY1B4&t=1800s) — Repeated complaints about unqualified leads warrant more specific sales feedback, including end-of-day reports.

Curated from Jeremy Haynes's public work. Not affiliated with or endorsed by Jeremy Haynes.
