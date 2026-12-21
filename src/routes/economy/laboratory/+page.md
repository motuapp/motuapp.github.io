---
title: Laboratory
lead: How the laboratory earns and what it costs.
---

<script lang="ts">
	import Table from "../../../lib/Table.svelte";
	import Callout from "../../../lib/Callout.svelte";
	import { CONFIG as C } from "../../../lib/config";
	import { fmt, income, upgradeCost, storageCap, hoursToFill } from "../../../lib/rules";
	const lab = C.lab;
	const levels = [1, 2, 3, 5, 10];
</script>

Earnings pile up inside the lab until you run [`/lab collect`](/economy/commands/lab/), and stop growing once the lab is full.

<Table rows={[
	["Buy a laboratory", `${fmt(lab.price)} 💵, includes ${lab.startingAmpoules} ampoule`],
	["Buy ampoules", `${fmt(lab.ampoulePrice)} 💵 each, up to ${lab.maxPerPurchase} at a time`],
	["Ampoule limit", `${lab.maxOwned} owned in total`],
	["Income", `${fmt(lab.incomePerAmpoule)} 💵 per ampoule per hour`],
	["Upgrade cost", `${fmt(lab.upgradeCostPerState)} × your current level`],
	["Storage limit", "Half of the upgrade cost at your level"]
]} />

## Hourly income

<Table head={["Ampoules", "Per hour"]} rows={[1, 5, 10, 25, lab.maxOwned].map((n) => [n, fmt(income(n))])} />

## Upgrades

Every lab starts at level 1. `/lab upgrade` costs the amount below for your current level and raises it by one. Your earnings so far are kept.

<Table head={["Level", "Upgrade cost", "Storage limit", `Full in (${lab.maxOwned} ampoules)`]} rows={levels.map((l) => [l, fmt(upgradeCost(l)), fmt(storageCap(l)), hoursToFill(l, lab.maxOwned)])} />

<Callout warn>

**Heads up:** buying ampoules past the limit is refused, not trimmed. If you own {lab.maxOwned - 2} and ask for {lab.maxPerPurchase}, Motu tells you to buy 2 or fewer.

</Callout>
