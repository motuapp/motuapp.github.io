// Verbatim copy of the bot repo's src/economy/config.ts; `pnpm check:config` flags any drift.
export const CONFIG = {
	rateLimit: { max: 5, windowSeconds: 10 },
	// Players start without a laboratory, shown as 0 ampoules; buying one grants 1 ampoule at state 1.
	newPlayer: { cash: 0, bank: 0, ampoules: 0, labState: 1 },
	// Tiers are tried in order; chances add up to 1 and the last tier catches any remainder.
	beg: {
		tiers: [
			{ name: "low", chance: 0.6, min: 1, max: 10 },
			{ name: "fair", chance: 0.28, min: 10, max: 30 },
			{ name: "good", chance: 0.1, min: 30, max: 80 },
			{ name: "big", chance: 0.02, min: 200, max: 400 },
		],
		hours: { min: 1, max: 12 },
	},
	// Pay is an hourly rate (rolled within the job's range) times the hours worked; better jobs pay more per hour.
	work: {
		hours: { min: 2, max: 8 },
		jobs: [
			{ name: "Barista", min: 28, max: 36 },
			{ name: "Librarian", min: 30, max: 40 },
			{ name: "Chef", min: 34, max: 44 },
			{ name: "Bus Driver", min: 36, max: 48 },
			{ name: "Plumber", min: 40, max: 52 },
			{ name: "Professor", min: 42, max: 54 },
			{ name: "Electrician", min: 44, max: 56 },
			{ name: "Firefighter", min: 48, max: 60 },
			{ name: "Web Developer", min: 52, max: 66 },
			{ name: "Pilot", min: 60, max: 76 },
		],
	},
	// How long buttons (again, deposit all, ...) stay usable before they grey out; Discord's edit window is 15 minutes.
	buttons: { expireSeconds: 120 },
	// How long the /delete data confirmation buttons work.
	deleteData: { confirmSeconds: 60 },
	rob: { stealPercent: 10, windowSeconds: 15, minVictimCash: 1000 },
	scratch: {
		betCap: 650_000,
		multipliers: { target: 2, dice: 3, bag: 5, diamond: 10 },
		gridSize: 9,
		matchCount: 3,
	},
	lab: {
		incomePerAmpoule: 3276,
		price: 5_000_000,
		startingAmpoules: 1,
		ampoulePrice: 10_276,
		maxPerPurchase: 5,
		maxOwned: 50,
		upgradeCostPerState: 329_142,
	},
} as const;
