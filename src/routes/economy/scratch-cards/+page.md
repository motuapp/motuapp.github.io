---
title: Scratch cards
lead: How /scratch cards pay out.
---

<script lang="ts">
	import Table from "../../../lib/Table.svelte";
	import { CONFIG as C } from "../../../lib/config";
	import { fmt, symbolRows, topMultiplier } from "../../../lib/rules";
	const s = C.scratch;
</script>

[`/scratch`](/economy/commands/scratch/) deals a card of {s.gridSize} hidden squares, each holding one of four equally likely symbols. Click squares until {s.matchCount} of the same symbol are revealed. That symbol sets the multiplier, up to {topMultiplier}x.

<Table head={["Symbol", "Multiplier"]} rows={symbolRows} />

## Payout

- The bet is never taken up front. A winning card pays **bet × (multiplier − 1)** on top of what you have, so a card can never lose money.
- With {s.gridSize} squares and 4 symbols, some symbol always reaches {s.matchCount} matches, so every card wins.
- The most you can bet is {fmt(s.betCap)}. Typing a larger number is refused, while `all` bets {fmt(s.betCap)} at most. See [amount formats](/basics/amounts/).
- You can only scratch your own card, and starting a new card closes any unfinished one.
