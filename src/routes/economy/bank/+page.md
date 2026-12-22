---
title: Cash and bank
lead: Money in the bank is safe from robbers.
---

<script lang="ts">
	import Table from "../../../lib/Table.svelte";
	import { CONFIG as C } from "../../../lib/config";
</script>

Everything is counted in whole bucks, and you hold it as either cash or bank. New players start with 0 of each.

<Table head={["", "Cash", "Bank"]} rows={[
	["Spend it", "Yes", "Move it to cash first"],
	["Robbers can take it", "Yes", "No"],
	["Counts toward your rank", "Yes", "Yes"]
]} />

Use [`/deposit`](/economy/commands/deposit/) to move cash into the bank and [`/withdraw`](/economy/commands/withdraw/) to take it back out. You cannot move more than you hold. Amounts follow the [usual formats](/basics/amounts/).

Your own [`/balance`](/economy/commands/balance/) card has **Deposit all** and **Withdraw all** buttons, so you can move everything without typing. Only you can press them, and they grey out after {C.buttons.expireSeconds} seconds.

[`/leaderboard`](/economy/commands/leaderboard/) lists the top 10 players of the server by cash plus bank, and your own rank there.

Only cash can be taken in a [robbery](/economy/robbery/), so deposit what you do not plan to spend. [`/balance`](/economy/commands/balance/) shows both, plus your lab earnings and your rank, which counts cash plus bank.
