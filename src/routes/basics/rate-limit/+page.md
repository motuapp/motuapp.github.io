---
title: Rate limit
lead: Every slash command counts toward one shared limit per player.
---

<script lang="ts">
	import { CONFIG as C } from "../../../lib/config";
</script>

You can run **{C.rateLimit.max} commands every {C.rateLimit.windowSeconds} seconds**. The count is per player and is shared across all commands, so five different commands count the same as five of one.

- Every slash command counts, including [`/ping`](/misc/commands/ping/), [`/rizz`](/misc/commands/rizz/) and [`/delete data`](/misc/commands/delete/).
- Clicking buttons, such as the squares on a scratch card or the confirmation on `/delete data`, does not count. The [`/scratch`](/economy/commands/scratch/) command that starts a card does.
- The **Again** buttons on `/beg`, `/work` and finished scratch cards run the command again, so they do count.
- A command that is over the limit does nothing: no money moves and no state changes. Wait a few seconds and run it again.
- `/ping`, `/rizz` and `/delete data` never create an account.
