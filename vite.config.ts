import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		// Markdown pages share the Doc template, which renders the frontmatter title and lead.
		mdsvex({ extensions: [".md"], templates: { default: new URL("./src/lib/Doc.svelte", import.meta.url) } }),
		sveltekit({
			extensions: [".svelte", ".md"],
			// Served from the root of motuapp.github.io, so no base path is needed.
			adapter: adapter({ fallback: "404.html" })
		})
	]
});
