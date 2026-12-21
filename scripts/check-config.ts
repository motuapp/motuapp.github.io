// Compares src/lib/config.ts with the bot repo's src/economy/config.ts and reports any difference.
// Usage: pnpm check:config [path to the bot repo] (default ../motu, or MOTU_BOT_PATH)
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CONFIG as site } from "../src/lib/config.ts";

const bot = resolve(process.argv[2] ?? process.env.MOTU_BOT_PATH ?? "../motu", "src/economy/config.ts");
const source = readFileSync(bot, "utf8");
const literal = /export const CONFIG = (\{[\s\S]*\}) as const;/.exec(source)?.[1];
if (!literal) throw new Error(`Could not find CONFIG in ${bot}`);
const upstream = new Function(`return ${literal}`)();

// Flatten both objects to "path = value" lines so differences read clearly.
const flatten = (value: unknown, path = ""): string[] =>
	value !== null && typeof value === "object"
		? Object.entries(value).flatMap(([k, v]) => flatten(v, path ? `${path}.${k}` : k))
		: [`${path} = ${value}`];

const mine = new Set(flatten(site));
const theirs = new Set(flatten(upstream));
const onlySite = [...mine].filter((l) => !theirs.has(l));
const onlyBot = [...theirs].filter((l) => !mine.has(l));

if (!onlySite.length && !onlyBot.length) {
	console.log("Site config matches the bot.");
} else {
	for (const l of onlyBot) console.log(`bot:  ${l}`);
	for (const l of onlySite) console.log(`site: ${l}`);
	process.exitCode = 1;
}
