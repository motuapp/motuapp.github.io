import { error } from "@sveltejs/kit";
import type { EntryGenerator, PageLoad } from "./$types";
import { bySlug, commands } from "../../../../lib/commands";

// Tell the static adapter which command pages to generate.
export const entries: EntryGenerator = () => commands.map(({ section, slug }) => ({ section, slug }));

export const load: PageLoad = ({ params }) => {
	const command = bySlug(params.section, params.slug);
	if (!command) error(404, "Command not found");
	const siblings = commands.filter((c) => c.section === command.section);
	const index = siblings.indexOf(command);
	return { command, prev: siblings[index - 1], next: siblings[index + 1] };
};
