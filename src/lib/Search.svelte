<script lang="ts">
	import { goto } from "$app/navigation";

	interface Entry {
		title: string;
		href: string;
		text: string;
	}

	let query = $state("");
	let index = $state<Entry[]>([]);
	let loaded = false;

	// The index is small, so it is fetched once, the first time the box is used.
	async function load() {
		if (loaded) return;
		loaded = true;
		index = await (await fetch("/search.json")).json();
	}

	const results = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return [];
		const score = (e: Entry) => (e.title.toLowerCase().includes(q) ? 2 : e.text.toLowerCase().includes(q) ? 1 : 0);
		return index.filter((e) => score(e)).sort((a, b) => score(b) - score(a)).slice(0, 7);
	});

	function open(href: string) {
		query = "";
		goto(href);
	}
</script>

<div class="search">
	<input type="search" placeholder="Search" aria-label="Search the docs" bind:value={query} onfocus={load} onkeydown={(e) => e.key === "Enter" && results[0] && open(results[0].href)} />
	{#if query.trim()}
		<ul class="card">
			{#each results as r}
				<li><a href={r.href} onclick={() => (query = "")}><strong>{r.title}</strong><span>{r.text}</span></a></li>
			{:else}
				<li class="none">No results</li>
			{/each}
		</ul>
	{/if}
</div>

<style>
	.search {
		position: relative;
	}
	input {
		width: 9.5rem;
		padding: 0.35rem 0.8rem;
		border: 1px solid var(--line);
		border-radius: 99px;
		background: var(--surface-2);
		color: var(--text);
		font: inherit;
		font-size: 0.88rem;
		transition: width 0.2s;
	}
	input:focus {
		outline: 2px solid var(--accent);
		width: 14rem;
	}
	ul {
		position: absolute;
		right: 0;
		top: calc(100% + 0.5rem);
		width: min(22rem, 85vw);
		margin: 0;
		padding: 0.4rem;
		list-style: none;
	}
	li a {
		display: block;
		padding: 0.5rem 0.7rem;
		border-radius: 10px;
		color: var(--text);
	}
	li a:hover {
		background: var(--accent-soft);
		text-decoration: none;
	}
	li span {
		display: block;
		color: var(--muted);
		font-size: 0.82rem;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.none {
		padding: 0.6rem 0.7rem;
		color: var(--muted);
	}
</style>
