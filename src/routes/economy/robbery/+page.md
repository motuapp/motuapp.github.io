---
title: Robbery
lead: How /rob and /stop work.
---

<script lang="ts">
	import { CONFIG as C } from "../../../lib/config";
	import { fmt } from "../../../lib/rules";
	const r = C.rob;
</script>

[`/rob`](/economy/commands/rob/) pings the victim, who has **{r.windowSeconds} seconds** to answer with the **Stop** button on the alert or with [`/stop`](/economy/commands/stop/) in the same channel. Only the victim can press the button, and it greys out when the time is up. If they do not, you take **{r.stealPercent}%** of the cash they hold at that moment, rounded down.

## Rules

- The victim needs at least {fmt(r.minVictimCash)} cash and an existing economy account.
- You cannot rob yourself, a bot, or someone outside the server.
- Someone who is already being robbed cannot be targeted again until it ends.
- A stopped robbery takes nothing. Money in the [bank](/economy/bank/) is never at risk.
