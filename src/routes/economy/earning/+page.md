---
title: Earning
lead: How /beg and /work pay out.
---

<script lang="ts">
	import Table from "../../../lib/Table.svelte";
	import { CONFIG as C } from "../../../lib/config";
	import { begRows, workRows } from "../../../lib/rules";
</script>

## Beg

[`/beg`](/economy/commands/beg/) rolls a tier by chance, then a random whole amount inside that tier's range, both ends included.

<Table head={["Tier", "Chance", "Payout"]} rows={begRows} />

## Work

[`/work`](/economy/commands/work/) gives you a random job and a shift of {C.work.hours.min} to {C.work.hours.max} hours. The hourly rate is rolled inside the job's range, and pay is rate times hours. Better jobs pay more per hour.

<Table head={["Job", "Hourly rate", "Average shift pay"]} rows={workRows} />
