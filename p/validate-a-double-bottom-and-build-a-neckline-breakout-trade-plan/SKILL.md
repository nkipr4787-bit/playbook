---
name: validate-a-double-bottom-and-build-a-neckline-breakout-trade-plan
description: "Use candlestick data to distinguish a qualifying double bottom from an invalid setup. Separate pattern validation from the neckline entry trigger, then calculate the trade levels using the creator’s reward-to-risk rule."
---

# Validate a double bottom and build a neckline breakout trade plan

## Purpose

Assess whether the user's chart qualifies as a double bottom using the initial candle's termination zone [Source 1, 00:00]. Deliver a trade plan that distinguishes pattern validity from entry eligibility [Source 1, 00:00], specifies the neckline crossing trigger [Source 1, 00:30] and identifies the stop and reward-to-risk target [Source 1, 00:30].

## When to use

- Use when a chart shows an initial swing low followed by a pullback that begins to reverse downward [Source 1, 00:00].
- Obtain candlestick information sufficient to distinguish the initial candle's body and low, subsequent wicks and closing prices [Source 1, 00:00].
- Obtain the neckline and lowest point of the pattern to establish trade levels [Source 1, 00:30].
- Charting platform, account requirements, permissions and timeframe are not specified. Ask for the user's chart or price data.

## Intake questions

Ask these questions first and wait for the user’s answers before continuing.

1. Which instrument and chart timeframe are you analyzing?
2. Can you provide a candlestick chart or open, high, low and close data showing the initial swing low, subsequent pullback and second decline?
3. What neckline price should I use, or can you mark it on the chart?
4. What exact stop price or offset below the lowest point should I use?
5. If price has crossed above the neckline, what entry price should I use for the calculation?

## Branching plan based on answers

The branch rules and “With the user:” hand-offs are this playbook's adaptations of the creator's method.

- If the initial swing low has formed but the pullback has yet to turn downward [Source 1, 00:00], report that the setup is developing.
- If the second decline has yet to touch the termination zone [Source 1, 00:00], leave the pattern unconfirmed.
- If price touches the zone [Source 1, 00:00], closes inside it [Source 1, 00:00] or wicks below it without closing below it [Source 1, 00:00], mark the pattern valid.
- If price closes below the zone [Source 1, 00:00], mark the pattern invalid and withhold the entry plan.
- If the pattern is valid but price has yet to cross above the neckline [Source 1, 00:30], provide a pending entry trigger. If price crosses above it [Source 1, 00:30], record the entry and calculate the trade levels.
- The neckline construction method and exact stop offset are not specified. Request missing values before calculating dependent prices.

## Step-by-step actions

1. Identify the first swing low [Source 1, 00:00]. Wait for the subsequent pullback to begin failing as price pushes lower again [Source 1, 00:00].
   With the user: Identify the initial low candle and point out the pullback and renewed decline on the supplied chart.
2. Draw the termination zone between the body and the low of the initial bottom candle [Source 1, 00:00].
   With the user: Record the lower edge of the candle body and its low as the upper and lower zone boundaries.
3. Determine whether the second decline at least touches the zone [Source 1, 00:00]. Accept a close inside it [Source 1, 00:00] or a wick extending below it [Source 1, 00:00]. Reject a close below it [Source 1, 00:00].
   With the user: Compare the second decline's low and closing prices with the recorded boundaries and give a validity verdict supported by those prices.
4. Keep pattern validation separate from entry [Source 1, 00:00]. Use the moment price crosses above the neckline as the entry trigger [Source 1, 00:30].
   With the user: Record the supplied neckline, identify whether the crossing has occurred and report either a pending trigger or the supplied entry price.
5. Place the stop just below the lowest point of the entire double bottom [Source 1, 00:30].
   With the user: Compare both bottoms, record the lowest price and apply the user's exact stop price or offset. If the offset or stop price is missing, leave the numerical stop pending.
6. Set the target using a one point four to one reward-to-risk ratio [Source 1, 00:30].
   With the user: Subtract the stop price from the entry price to obtain risk in price units. Multiply that risk by one point four [Source 1, 00:30] and add the resulting reward distance to the entry price. Present the pattern verdict, zone boundaries, neckline, entry status, stop, risk and target together, leaving dependent calculations pending when inputs are missing.

## Checks / done criteria

- Confirm the initial swing low preceded the pullback and renewed downward movement [Source 1, 00:00]. Verify that the zone spans the initial candle's body edge to its low [Source 1, 00:00].
- Require at least a touch of the zone [Source 1, 00:00]. A close inside qualifies [Source 1, 00:00]. A wick below is permissible [Source 1, 00:00]. A close below invalidates the setup [Source 1, 00:00].
- A valid pattern alone does not trigger entry [Source 1, 00:00]. Confirm a crossing above the neckline before reporting the entry as triggered [Source 1, 00:30]. A candle-close confirmation requirement is not specified.
- Verify that the stop is just below the lowest point across both bottoms [Source 1, 00:30], including any qualifying lower wick [Source 1, 00:00].
- Verify that the distance from entry to target is one point four times the distance from entry to stop [Source 1, 00:30].
- The completed assessment must distinguish an unconfirmed or invalid pattern from a valid pattern awaiting entry [Source 1, 00:00] and a triggered setup with its stop and target [Source 1, 00:30].
- This is educational information, not financial advice. Trading can result in losses, and the target does not guarantee a profitable trade.

## Sources

1. [This is one of the most profitable ways to trade the double-bottom strategy...](https://www.instagram.com/reel/C3FBLIBsAjF/)
   - [00:00](https://www.instagram.com/reel/C3FBLIBsAjF/) — Wait for an initial swing low and a pullback that begins reversing downward. Mark the zone between the initial candle's body and low. Require a touch of that zone, allow a close inside or a wick beyond it, and invalidate a close below it. Pattern validity alone does not authorize entry.
   - [00:30](https://www.instagram.com/reel/C3FBLIBsAjF/) — Use a crossing above the double-bottom neckline as the entry trigger. Position the stop just below the lowest point of the pattern and set the target at a one point four to one reward-to-risk ratio.

Curated from Steven Hart's public work. Not affiliated with or endorsed by Steven Hart.
