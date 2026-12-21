<script lang="ts">
	import { commandHref, commands } from "../../lib/commands";

	const groups = [
		{ title: "Economy", section: "economy" },
		{ title: "Misc", section: "misc" }
	];
</script>

<svelte:head><title>All commands · Motu</title></svelte:head>

<h1>All commands</h1>
<p class="lead">Everything Motu can do, grouped by feature area. Most commands only work inside servers, and all share one <a href="/basics/rate-limit/">rate limit</a>.</p>

{#each groups as group}
	<h2>{group.title}</h2>
	<div class="grid">
		{#each commands.filter((c) => c.section === group.section) as c}
			<a class="card item" href={commandHref(c)}>
				<code>/{c.slug}</code>
				<span>{c.summary}</span>
			</a>
		{/each}
	</div>
{/each}

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
		gap: 1rem;
	}
	.item {
		padding: 1.2rem 1.3rem;
		color: var(--text);
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		transition: transform 0.25s;
	}
	.item:hover {
		text-decoration: none;
		transform: translateY(-3px);
	}
	.item span {
		color: var(--muted);
		font-size: 0.93rem;
	}
	.item code {
		align-self: flex-start;
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 600;
	}
</style>
