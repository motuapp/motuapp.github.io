export type SectionId = "economy" | "misc";

export interface Option {
	name: string;
	type: string;
	required: boolean;
	description: string;
}

export interface Command {
	slug: string;
	section: SectionId;
	summary: string;
	/** Usage lines shown in the code block. */
	usage: string[];
	options: Option[];
	examples: { command: string; note: string }[];
	/** Guide page that explains the rules behind the command. */
	guide?: { title: string; href: string };
	/** Short plain-text remarks. */
	notes?: string[];
	serverOnly: boolean;
}

const amount = (verb: string): Option => ({ name: "amount", type: "Text", required: true, description: `Amount to ${verb} (e.g. 500, 2.5k, 1m, all)` });
const user = (description: string, required = false): Option => ({ name: "user", type: "User", required, description });
const bank = { title: "Cash and bank", href: "/economy/bank/" };
const earning = { title: "Earning", href: "/economy/earning/" };
const robbery = { title: "Robbery", href: "/economy/robbery/" };

export const commands: Command[] = [
	{
		slug: "balance", section: "economy", serverOnly: true, guide: bank,
		summary: "See your cash, bank, lab earnings and rank.",
		usage: ["/balance [user]"],
		options: [user("Whose balance to check")],
		examples: [
			{ command: "/balance", note: "Shows your own balance." },
			{ command: "/balance user:@sam", note: "Shows Sam's balance without creating an account for them." }
		],
		notes: [
			"Leave user out to see your own balance. Rank orders players by cash plus bank. Someone who has never played shows zeros.",
			"Your own balance has Deposit all and Withdraw all buttons. Only you can use them, and they grey out after a short while."
		]
	},
	{
		slug: "leaderboard", section: "economy", serverOnly: true, guide: bank,
		summary: "See the richest players in this server.",
		usage: ["/leaderboard"],
		options: [],
		examples: [{ command: "/leaderboard", note: "Shows the top 10 players of this server by cash plus bank, and your own rank." }],
		notes: ["Only players who have used Motu in this server are listed, so someone shows up after their first command here. Balances are the same in every server; each server just has its own list."]
	},
	{
		slug: "deposit", section: "economy", serverOnly: true, guide: bank,
		summary: "Move cash into your bank.",
		usage: ["/deposit <amount>"],
		options: [amount("deposit")],
		examples: [
			{ command: "/deposit amount:500", note: "Deposits 500." },
			{ command: "/deposit amount:2.5k", note: "Deposits 2,500." },
			{ command: "/deposit amount:all", note: "Deposits all of your cash." }
		]
	},
	{
		slug: "withdraw", section: "economy", serverOnly: true, guide: bank,
		summary: "Take cash out of your bank.",
		usage: ["/withdraw <amount>"],
		options: [amount("withdraw")],
		examples: [
			{ command: "/withdraw amount:1m", note: "Withdraws 1,000,000." },
			{ command: "/withdraw amount:all", note: "Withdraws everything in your bank." }
		]
	},
	{
		slug: "beg", section: "economy", serverOnly: true, guide: earning,
		summary: "Beg strangers for a few bucks.",
		usage: ["/beg"],
		options: [],
		examples: [{ command: "/beg", note: "Rolls a payout tier and adds the amount to your cash." }],
		notes: ["The result has an Again button that does the same thing without typing. Only you can press it, it counts toward the rate limit, and it greys out after a short while."]
	},
	{
		slug: "work", section: "economy", serverOnly: true, guide: earning,
		summary: "Work a random job for an hourly wage.",
		usage: ["/work"],
		options: [],
		examples: [{ command: "/work", note: "Pays a random hourly rate times a random shift length." }],
		notes: ["The result has an Again button that does the same thing without typing. Only you can press it, it counts toward the rate limit, and it greys out after a short while."]
	},
	{
		slug: "lab", section: "economy", serverOnly: true, guide: { title: "Laboratory", href: "/economy/laboratory/" },
		summary: "Own a laboratory that earns bucks every hour.",
		usage: ["/lab buy", "/lab status", "/lab collect", "/lab upgrade", "/lab ampoules <amount>"],
		options: [
			{ name: "buy", type: "Subcommand", required: false, description: "Buy your first laboratory." },
			{ name: "status", type: "Subcommand", required: false, description: "See your laboratory" },
			{ name: "collect", type: "Subcommand", required: false, description: "Collect your laboratory earnings" },
			{ name: "upgrade", type: "Subcommand", required: false, description: "Upgrade your laboratory to store more earnings" },
			{ name: "ampoules", type: "Subcommand", required: false, description: "Buy ampoules to earn more per hour" },
			{ name: "amount", type: "Whole number", required: true, description: "How many to buy, 1 to 5. Only used by /lab ampoules." }
		],
		examples: [
			{ command: "/lab buy", note: "Buys a laboratory with one ampoule." },
			{ command: "/lab ampoules amount:3", note: "Buys three more ampoules." },
			{ command: "/lab collect", note: "Cashes out what the lab has earned so far." }
		],
		notes: ["Every subcommand except buy needs a laboratory first. Status shows ampoules, upgrade state, earnings per hour, next upgrade cost, current earnings and the storage limit."]
	},
	{
		slug: "scratch", section: "economy", serverOnly: true, guide: { title: "Scratch cards", href: "/economy/scratch-cards/" },
		summary: "Scratch a card. Every card wins.",
		usage: ["/scratch <bet>"],
		options: [{ name: "bet", type: "Text", required: true, description: "Amount to scratch with, max 650k (e.g. 500, 2.5k, all)" }],
		examples: [
			{ command: "/scratch bet:500", note: "Scratches a card with a 500 bet." },
			{ command: "/scratch bet:2.5k", note: "Bets 2,500." },
			{ command: "/scratch bet:all", note: "Bets all your cash, up to the maximum." }
		],
		notes: ["When a card is finished it shows an Again button that deals a new card with the same bet. Only you can press it, it counts toward the rate limit, and it greys out after a short while."]
	},
	{
		slug: "rob", section: "economy", serverOnly: true, guide: robbery,
		summary: "Try to rob another player's cash.",
		usage: ["/rob <user>"],
		options: [user("Who to rob", true)],
		examples: [{ command: "/rob user:@sam", note: "Starts a robbery. Sam can answer with /stop or the Stop button in time." }],
		notes: ["The target must be another player in this server, not a bot or yourself, with an economy account and enough cash to rob."]
	},
	{
		slug: "stop", section: "economy", serverOnly: true, guide: robbery,
		summary: "Stop someone who is robbing you.",
		usage: ["/stop"],
		options: [],
		examples: [{ command: "/stop", note: "Cancels the robbery in progress against you." }],
		notes: [
			"Run it in the same channel as the robbery. If you are in another channel, Motu tells you where to go.",
			"The robbery alert also has a Stop button that does the same. Only the player being robbed can press it, and it greys out when the time is up."
		]
	},
	{
		slug: "ping", section: "misc", serverOnly: false,
		summary: "Check that the bot is alive.",
		usage: ["/ping"],
		options: [],
		examples: [{ command: "/ping", note: 'Motu replies "I am Motu Motu".' }],
		notes: ["Works anywhere. It counts toward the shared rate limit and never creates an account."]
	},
	{
		slug: "rizz", section: "misc", serverOnly: false,
		summary: "Drop a computer-science pickup line, optionally at someone.",
		usage: ["/rizz [user]"],
		options: [user("Rizz up someone special")],
		examples: [
			{ command: "/rizz", note: "Posts a random pickup line." },
			{ command: "/rizz user:@sam", note: "Posts a random line and mentions Sam." }
		],
		notes: ["Works anywhere. It counts toward the shared rate limit and never creates an account."]
	},
	{
		slug: "delete", section: "misc", serverOnly: false, guide: { title: "Privacy Policy", href: "/privacy/" },
		summary: "Permanently delete all your data from the bot.",
		usage: ["/delete data"],
		options: [{ name: "data", type: "Subcommand", required: false, description: "Delete everything the bot stores about you. It takes no options." }],
		examples: [{ command: "/delete data", note: "Shows a private warning with Delete my data and Cancel buttons." }],
		notes: [
			"Works in servers and in DMs with the bot. The warning is visible only to you, and only you can use its buttons. Confirm within the time shown or run the command again.",
			"It deletes your cash, bank, laboratory, scratch cards and robbery history, and it cannot be undone. It is blocked while a robbery involving you is still running.",
			"It counts toward the shared rate limit, but clicking its buttons does not, and it never creates an account."
		]
	}
];

export const commandHref = (c: Command) => `/${c.section}/commands/${c.slug}/`;
export const bySlug = (section: string, slug: string) => commands.find((c) => c.section === section && c.slug === slug);
