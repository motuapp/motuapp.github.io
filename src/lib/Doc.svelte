<script lang="ts">
	import type { Snippet } from "svelte";

	// Layout for every Markdown page: frontmatter supplies the title and intro line.
	let { title, lead, children }: { title: string; lead?: string; children: Snippet } = $props();
</script>

<svelte:head>
	<title>{title} · Motu</title>
	{#if lead}<meta name="description" content={lead} />{/if}
</svelte:head>

<h1>{title}</h1>
{#if lead}<p class="lead">{lead}</p>{/if}
{@render children()}
