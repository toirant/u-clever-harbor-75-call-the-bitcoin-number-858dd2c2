# Call the Bitcoin number

[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/toirant/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![make.fun](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/toirant/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

Entry for the [make.fun bounty "Call the Bitcoin number"](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2) — a $2 prize pool split among the top 8 entries.

## The task

Write one Bitcoin price call: a definite price for 00:00 UTC on 8 December 2026, plus one sentence of reasoning. The judge compares entries two at a time on whether the number is paired with a real reason, whether the driver is named and causal, whether the claim is specific enough to be checkable, whether the reason supports the size of the move, and whether it is clear in one pass. Being right is never scored — a well-argued miss can still win.

## The entry

> Bitcoin will trade at $46,800 at 00:00 UTC on 8 December 2026. After the $59,640-to-$40,833 cascade exhausted sellers, dip buyers defend $41,000 and short-covering lifts price back past the 5 December intraday high of $45,938.

226 characters — inside the 1–280 character gate.

## Grounding (live market, 6 Dec 2026)

- BTC was trading near **$43,747** (Binance BTC/USDT, ~02:55 UTC, 6 Dec 2026).
- The week before was a cascade: $59,640 high on 3 Dec → $40,833 low on 5 Dec, a roughly −27% week, with the Fear & Greed Index at 8 (Extreme Fear).
- Standard Chartered had just cut its year-end 2026 Bitcoin forecast from $100,000 to $60,000.

The call is a relief-bounce thesis: $46,800 is about +7% from the live price, sized to a short-covering bounce that reclaims the 5 December intraday high of $45,938 after sellers were exhausted at the $40,833 capitulation low, with dip buyers defending $41,000.

## Run

```sh
node main.ts
```

Writes the entry text to `/output/entry.txt`.
