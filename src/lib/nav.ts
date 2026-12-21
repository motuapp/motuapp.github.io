import { commandHref, commands, type SectionId } from "./commands";

export interface NavLink {
	title: string;
	href: string;
}
export interface NavGroup {
	title?: string;
	links: NavLink[];
}
export interface Section {
	title: string;
	href: string;
	groups: NavGroup[];
}

const commandLinks = (section: SectionId): NavLink[] =>
	commands.filter((c) => c.section === section).map((c) => ({ title: `/${c.slug}`, href: commandHref(c) }));

/** The whole site's navigation. A new top-level section is one more entry here plus a folder in src/routes. */
export const sections: Section[] = [
	{ title: "Getting started", href: "/getting-started/", groups: [] },
	{ title: "All commands", href: "/commands/", groups: [] },
	{
		title: "Economy",
		href: "/economy/",
		groups: [
			{
				title: "Guides",
				links: [
					{ title: "Overview", href: "/economy/" },
					{ title: "Earning", href: "/economy/earning/" },
					{ title: "Cash and bank", href: "/economy/bank/" },
					{ title: "Laboratory", href: "/economy/laboratory/" },
					{ title: "Scratch cards", href: "/economy/scratch-cards/" },
					{ title: "Robbery", href: "/economy/robbery/" }
				]
			},
			{ title: "Commands", links: commandLinks("economy") }
		]
	},
	{ title: "Misc", href: "/misc/", groups: [{ title: "Commands", links: commandLinks("misc") }] },
	{
		title: "Basics",
		href: "/basics/",
		groups: [
			{
				links: [
					{ title: "Overview", href: "/basics/" },
					{ title: "Amount formats", href: "/basics/amounts/" },
					{ title: "Rate limit", href: "/basics/rate-limit/" }
				]
			}
		]
	},
	{
		title: "Legal",
		href: "/terms/",
		groups: [{ links: [{ title: "Terms of Service", href: "/terms/" }, { title: "Privacy Policy", href: "/privacy/" }] }]
	}
];

/** The section a path belongs to; its tree fills the sidebar. */
export function sectionFor(path: string) {
	const clean = path.replace(/\/$/, "");
	return sections.find((s) => {
		const base = s.href.replace(/\/$/, "");
		const listed = s.groups.some((g) => g.links.some((l) => l.href.replace(/\/$/, "") === clean));
		return listed || clean === base || clean.startsWith(base + "/");
	});
}
