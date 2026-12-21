---
title: Amount formats
lead: Any command that takes an amount of money reads it the same way.
---

<script lang="ts">
	import Table from "../../../lib/Table.svelte";
	import { CONFIG as C } from "../../../lib/config";
	import { fmt } from "../../../lib/rules";
</script>

Letters are not case sensitive.

<Table head={["You type", "You get"]} rows={[
	["500", "500"],
	["1,000,000", "1,000,000"],
	["10k", "10,000"],
	["2.5k", "2,500"],
	["1.5m", "1,500,000"],
	["1b", "1,000,000,000"],
	["all", "Everything available (cash, or bank for withdraw)"]
]} />

## Rules

- A decimal needs a suffix and must come out as a whole number, so `2.5` and `1.0001k` are rejected.
- Zero and amounts larger than you hold are rejected.
- For [`/scratch`](/economy/commands/scratch/), `all` bets at most {fmt(C.scratch.betCap)}, and typing a bigger number is refused.
