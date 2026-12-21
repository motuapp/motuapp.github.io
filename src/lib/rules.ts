import { CONFIG } from "./config";

// Display helpers derived from the bot's numbers, so pages never hard-code a rule.
export const fmt = (n: number) => n.toLocaleString("en-US");

const { lab, scratch, beg, work } = CONFIG;

export const upgradeCost = (level: number) => lab.upgradeCostPerState * level;
export const storageCap = (level: number) => Math.floor(upgradeCost(level) / 2);
export const income = (ampoules: number) => lab.incomePerAmpoule * ampoules;
export const hoursToFill = (level: number, ampoules: number) =>
	`${(Math.round((storageCap(level) / income(ampoules)) * 10) / 10).toLocaleString("en-US")} h`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
export const begRows = beg.tiers.map((t) => [cap(t.name), `${Math.round(t.chance * 100)}%`, `${fmt(t.min)} to ${fmt(t.max)}`]);

const avg = (min: number, max: number) => (min + max) / 2;
export const workRows = work.jobs.map((j) => [j.name, `${j.min} to ${j.max}`, fmt(avg(j.min, j.max) * avg(work.hours.min, work.hours.max))]);

const symbolInfo = { target: ["🎯", "Target"], dice: ["🎲", "Dice"], bag: ["💰", "Money bag"], diamond: ["💎", "Diamond"] } as const;
export const symbolRows = (Object.keys(scratch.multipliers) as (keyof typeof symbolInfo)[]).map((k) => [
	`${symbolInfo[k][0]} ${symbolInfo[k][1]}`,
	`${scratch.multipliers[k]}x`
]);
export const topMultiplier = Math.max(...Object.values(scratch.multipliers));
export const bigBeg = Math.round(beg.tiers[beg.tiers.length - 1].chance * 100);
