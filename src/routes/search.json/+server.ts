import { json } from "@sveltejs/kit";
import { commandHref, commands } from "../../lib/commands";

export const prerender = true;

// Every Markdown page's source, so titles, intros and headings can be indexed at build time.
const pages = import.meta.glob("/src/routes/**/+page.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export interface SearchEntry {
	title: string;
	href: string;
	text: string;
}

function fromMarkdown(file: string, source: string): SearchEntry {
	const front = /^---\n([\s\S]*?)\n---/.exec(source)?.[1] ?? "";
	const field = (key: string) => new RegExp(`^${key}:\\s*(.*)$`, "m").exec(front)?.[1] ?? "";
	const headings = [...source.matchAll(/^##+ (.+)$/gm)].map((m) => m[1]);
	const href = file.replace("/src/routes", "").replace("+page.md", "");
	return { title: field("title"), href, text: [field("lead"), ...headings].join(" · ") };
}

export const GET = () => {
	const docs = Object.entries(pages).map(([file, source]) => fromMarkdown(file, source));
	const cmds = commands.map((c) => ({ title: `/${c.slug}`, href: commandHref(c), text: c.summary }));
	return json([...docs, ...cmds]);
};
