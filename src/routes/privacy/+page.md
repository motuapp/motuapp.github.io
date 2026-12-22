---
title: Privacy Policy
lead: What data Motu stores, why, how long, and how to have it deleted.
---

Effective date: 2026-12-20

<script lang="ts">
	import { CONFIG as C } from "../../lib/config";
</script>

This policy covers the Motu Discord bot and this documentation site. By using the bot you agree to it. If you do not agree, do not use the bot.

## What the bot receives

Motu only works through slash commands and button clicks. It does not read messages in your servers and does not request message content. When you run a command, Discord sends Motu the details of that interaction:

- your Discord user ID, username, display name and avatar
- the server (guild) ID and channel ID where you ran the command
- the options you entered, such as an amount or a user you picked, and basic details of a picked user (ID, name, whether they are a bot, whether they are in the server)

Names and avatars are used only to write the reply and are not stored.

## What the bot stores

Motu stores the following in a database. Nothing else is saved.

| Data | What it contains |
| --- | --- |
| Player account | Your Discord user ID, cash, bank, laboratory ampoules, laboratory level and stored earnings, and when the account was created and the lab last updated |
| Rate limit record | Your Discord user ID, the start time of your current command window and how many commands you ran in it |
| Server activity | Your Discord user ID and the ID of each server where you ran an economy command, so a server's leaderboard lists only its own players |
| Scratch cards | Your Discord user ID, the bet, the card's symbols, which squares you scratched and whether the card is open, done or abandoned |
| Robberies | The server ID, channel ID, the robber's and the victim's Discord user IDs, when the robbery window ends and its status |

While a robbery is running, Motu also keeps a temporary Discord interaction token in short-lived storage so it can post the result in the channel. That token is deleted when the robbery timer ends, a few seconds after the robbery is settled or stopped.

Your account is created the first time you run an economy command. A rate limit record is created the first time you run any command, including `/ping` and `/rizz`, which create no account. Looking at someone's balance or robbing them does not create an account for them.

## Operational logs

Separately from the database, the bot writes operational logs to Cloudflare's Workers Logs so the owner can see whether commands succeed and how long they take. For each interaction Discord signed, a log entry holds the interaction ID, your Discord user ID, the server ID, the command or button name (and subcommand), the result status and how long it took. It does not hold the options you typed, your username or avatar, or message content. If something fails, the log also holds the error text. Requests that do not carry a valid Discord signature are logged only as a generic line with a status code.

Cloudflare's documentation currently says Workers Logs are kept for 7 days, and then removed automatically. That period is set by Cloudflare and may change, so treat it as accurate as of the effective date above.

## Why it is stored

To run the bot: to keep balances, to enforce the rate limit, to let a scratch card be finished, and to settle robberies. The operational logs are used only to find and fix problems. The data is not used for advertising, profiling or anything else.

## How long it is kept

There is no automatic deletion. Data stays until you delete it with `/delete data` or the owner deletes it by hand. Player accounts, scratch cards and robbery records stay until they are deleted by hand, including after you stop using the bot or leave a server. Operational logs are not part of this and expire on their own, as described above. The rate limit record is a single row per user that is overwritten as you use commands. The robbery interaction token is deleted when the robbery timer ends.

## Who it is shared with

Nothing is sold or shared for marketing. The data is handled by the services Motu runs on:

- **Discord** sends and receives the interactions and displays the bot's replies. Discord's [Privacy Policy](https://discord.com/privacy) applies to that.
- **Cloudflare** hosts the bot and its database. Cloudflare keeps the operational logs described above and may keep its own request and error logs for the bot, under its own [Privacy Policy](https://www.cloudflare.com/privacypolicy/).

This documentation site is hosted on GitHub Pages. It has no accounts, no analytics and no tracking cookies. It stores one setting in your browser, the light or dark theme. GitHub may log visits under its own policy.

## Deleting your data

You can delete your own data at any time with [`/delete data`](/misc/commands/delete/). It works in servers and in DMs with the bot.

- Motu shows you a warning that only you can see, with Delete my data and Cancel buttons. You have {C.deleteData.confirmSeconds} seconds to confirm, and only the person who ran the command can use the buttons.
- Confirming permanently deletes, in one step, your player account (cash, bank and laboratory), the servers you were seen in, your scratch cards, every robbery record where you were the robber or the victim, and your rate limit record. This cannot be undone. It does not remove operational logs, which still mention your user ID until they expire (about 7 days, set by Cloudflare).
- You cannot delete your data while a robbery involving you is still running. A robbery lasts {C.rob.windowSeconds} seconds, so try again afterwards.
- If nothing is stored about you, Motu tells you so.

After a deletion, the next command you run creates a new rate limit record that holds only your Discord user ID and a counter. A new player account is created only if you run an economy command again.

Motu has no support contact, so there is no way to request deletion by email or message. The command is the way to do it.

## Children

Discord requires users to be at least 13 years old, or older where local law says so. Motu is not meant for anyone under that age and does not knowingly store data about them. If that applies to you, run `/delete data` to delete your data.

## Changes

This policy may change. The effective date at the top shows the latest version. Continuing to use the bot after a change means you accept it.

## Contact

Motu has no support contact. Use `/delete data` to remove your data.
