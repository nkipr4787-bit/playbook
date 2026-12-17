---
name: estimate-delayed-meta-ad-revenue-and-set-a-holiday-spend-target
description: "Use this playbook when Meta ad performance looks weak ahead of Black Friday or Cyber Monday. Compare seven-day and 28-day click attribution, establish your account’s usual conversion lag and examine historical holiday patterns. Turn the findings into a spending recommendation that accounts for your budget and any independent incrementality measurements."
---

# Estimate Delayed Meta Ad Revenue and Set a Holiday Spend Target

## Purpose

Help the user quantify conversion value attributed to days 8–28 after an ad click and assess a proposed holiday spending decision. Produce a compact attribution comparison and a recommendation with explicit assumptions.

## When to use

Use this when early holiday advertising looks inefficient, a budget reduction is under consideration, or the user wants to establish a seasonal Meta advertising target.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which Meta account, conversion event, currency and holiday period are we evaluating?
2. What are the seven-day and 28-day click conversion values for a normal historical period and last year’s Black Friday–Cyber Monday period, if available?
3. What are your current spend, planned spend, spending limit and efficiency target, including the metric and attribution window used?
4. Do you have an independently measured incrementality result, and is it already reflected in your target?
5. What does your holiday revenue forecast or historical sales data show about demand by day or hour?

## Branching plan based on answers

The branch rules and “With the user:” sections are this playbook’s adaptations, not the creator’s claims.

- **No account access:** Ask the user to paste the two click-window values for each period. If either window is unavailable, provide a partially completed comparison and identify the missing figures.
- **No holiday history:** Calculate the normal-period split and leave the seasonal adjustment unresolved. Do not substitute the source’s approximate split for account data.
- **Independent incrementality measurement available:** Check how the user defines and applies it. Retain an already adjusted target or calculate a revision using the user’s documented method. Avoid counting the same effect twice.
- **No independent measurement:** Offer an illustrative seven-day ROAS target only if the user supplies a comparable 28-day ROAS target. Otherwise report the lag and leave the numerical target unchanged.
- **Demand timing and budget:** If historical timing supports later demand and planned spending fits the limit, evaluate holding the plan. If the plan exceeds the limit, calculate a capped alternative. If timing evidence is weak, give a conditional recommendation and identify what would resolve it.

## Step-by-step actions

1. Compare seven-day and 28-day click reporting in Meta’s ads interface, where the 28-day view was available at the time of recording [Source 1, 04:00]. With the user: Collect both conversion values for each available period in a table using the same account scope, event, currency and dates within each pair.
2. Subtract seven-day conversion value from 28-day conversion value to isolate value attributed to days 8–28 [Source 1, 04:30]. With the user: Label the values V7 and V28, calculate delayed value as V28 − V7, early share as V7 ÷ V28 × 100 and delayed share as (V28 − V7) ÷ V28 × 100.
3. Compare the results with the approximate 80% early and 20% delayed split observed across the accounts discussed [Source 1, 05:00]. With the user: Add the account’s actual split and its delayed-share difference from 20% in percentage points. Treat the reference as context only.
4. Consider independently measured incrementality when setting media targets [Source 1, 06:00]. With the user: Record the measurement, its definition and whether the current target already incorporates it. Show any supported adjustment separately from the attribution calculation.
5. Where incrementality is unavailable, consider lowering the reported efficiency target using the click-window difference [Source 1, 06:30]. With the user: For a comparable 28-day ROAS target, calculate an illustrative seven-day equivalent as target ROAS × V7 ÷ V28, assuming the same spend and historical value split. Label this an attribution-based scenario.
6. Establish the account’s normal lag and compare it with last year’s Black Friday–Cyber Monday pattern [Source 1, 13:00]. With the user: Subtract the normal delayed share from the holiday delayed share in percentage points. If both periods are available, show how each split changes the illustrative target where applicable.
7. Examine November revenue by day and Black Friday–Cyber Monday revenue by hour before deciding whether to maintain spend [Source 1, 09:30]. With the user: Compare actual pacing with the forecast and spending limit. Write a short decision note giving the proposed spend, applicable efficiency target, reason to hold or revise the plan and the next demand period to review.

## Checks / done criteria

- The comparison shows each period’s dates, V7, V28, delayed value and both percentage shares, or identifies missing inputs.
- For valid positive V28 values, the two shares total approximately 100% after rounding. Flag zero or negative denominators and cases where V7 exceeds V28 for investigation before interpreting the split.
- The seasonal comparison uses percentage points and distinguishes observed history from assumed future demand.
- The recommendation states the spending amount or explains why it remains unresolved, respects the stated limit and identifies the target’s attribution window.
- The lag calculation is clearly separated from causal incrementality evidence. Delayed attribution does not establish that advertising caused those sales.
- A holiday demand increase is uncertain. Maintaining spend carries a risk of additional advertising costs without sufficient revenue.

## Sources

1. [The Truth About Meta Performance Before Black Friday (Stop Pulling Spend!)](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=240s)
   - [04:00](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=240s) — The team compared seven-day and 28-day click reporting and accessed the longer window through Meta’s ads interface at the time.
   - [04:30](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=270s) — The difference between 28-day and seven-day conversion values represents attributed value from days 8–28.
   - [05:00](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=300s) — The observed accounts suggested a rough split of 80% early value and 20% delayed value.
   - [06:00](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=360s) — The team incorporates its measured incrementality percentage into Meta media targets.
   - [06:30](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=390s) — Advertisers without incrementality-based targets can use the attribution-window difference to consider lower efficiency targets, while recognizing this is not an incrementality test.
   - [09:30](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=570s) — The discussion recommends examining daily November revenue and hourly holiday revenue alongside delayed attribution when assessing whether to maintain spend.
   - [13:00](https://www.youtube.com/watch?v=bDYRIn1DQZI&t=780s) — The discussion recommends comparing an account’s normal conversion split with its previous Black Friday–Cyber Monday pattern.

Curated from Common Thread Collective's public work. Not affiliated with or endorsed by Common Thread Collective.
