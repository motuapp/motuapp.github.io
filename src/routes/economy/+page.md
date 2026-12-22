---
title: Economy
lead: Cash, bank, jobs, the laboratory, scratch cards, robbery and the leaderboard.
---

<script lang="ts">
	import { CONFIG as C } from "../../lib/config";
	import { fmt } from "../../lib/rules";
</script>

## Quick start

1. Run [`/balance`](/economy/commands/balance/) to open your account. You start with 0 cash and 0 in the bank.
2. Run [`/beg`](/economy/commands/beg/) and [`/work`](/economy/commands/work/) to earn your first bucks.
3. Run [`/deposit amount:all`](/economy/commands/deposit/) to keep your money safe. Only cash can be robbed.
4. At {fmt(C.lab.price)} cash, [`/lab buy`](/economy/commands/lab/) gets you a laboratory that earns every hour.
5. [`/scratch`](/economy/commands/scratch/) plays a scratch card with the cash you choose to bet.
6. [`/leaderboard`](/economy/commands/leaderboard/) shows the richest players of your server.

Many results have buttons: Again on `/beg`, `/work` and finished scratch cards, Deposit all and Withdraw all on `/balance`, and Stop on a robbery alert. Only the player the message is about can press them, and they grey out after a short while.

## Guides

- [Earning](/economy/earning/) covers `/beg` and `/work`.
- [Cash and bank](/economy/bank/) covers keeping money safe.
- [Laboratory](/economy/laboratory/) covers hourly income, ampoules and upgrades.
- [Scratch cards](/economy/scratch-cards/) covers multipliers and payouts.
- [Robbery](/economy/robbery/) covers `/rob` and `/stop`.

Amounts and the rate limit work the same across Motu, see [Basics](/basics/).

