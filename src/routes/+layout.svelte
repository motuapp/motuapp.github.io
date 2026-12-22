<script lang="ts">
	import "../app.css";
	import { page } from "$app/state";
	import { sectionFor, sections } from "../lib/nav";
	import Search from "../lib/Search.svelte";

	let { children } = $props();
	let menuOpen = $state(false);
	const isHome = $derived(page.url.pathname === "/");
	const path = $derived(page.url.pathname);
	const section = $derived(sectionFor(path));
	const hasSidebar = $derived((section?.groups.length ?? 0) > 0);
	const here = (href: string) => path === href;

	function toggleTheme() {
		const dark = document.documentElement.dataset.theme
			? document.documentElement.dataset.theme === "dark"
			: matchMedia("(prefers-color-scheme: dark)").matches;
		const next = dark ? "light" : "dark";
		document.documentElement.dataset.theme = next;
		localStorage.setItem("theme", next);
	}

	// Close the mobile menu after navigating.
	$effect(() => {
		page.url.pathname;
		menuOpen = false;
	});
</script>

<header>
	<nav class="bar">
		<a class="brand" href="/"><img class="logo" src="/logo-head.svg" alt="" width="28" height="28" />Motu</a>
		<div class="links">
			{#each sections as s}
				<a href={s.href} class={{ on: s === section }}>{s.title}</a>
			{/each}
		</div>
		<Search />
		<button class="icon" onclick={toggleTheme} aria-label="Toggle light and dark theme">◐</button>
		<button class="icon menu" onclick={() => (menuOpen = !menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
	</nav>
	{#if menuOpen}
		<div class="drawer">
			{#each sections as s}
				<a class="top" href={s.href}>{s.title}</a>
				{#each s.groups as g}
					{#each g.links as l}<a href={l.href} class={{ on: here(l.href) }}>{l.title}</a>{/each}
				{/each}
			{/each}
		</div>
	{/if}
</header>

{#if isHome}
	{@render children()}
{:else}
	<div class={["shell", !hasSidebar && "solo"]}>
		{#if hasSidebar && section}
			<aside>
				{#each section.groups as g}
					{#if g.title}<h4>{g.title}</h4>{/if}
					{#each g.links as l}<a href={l.href} class={{ on: here(l.href) }}>{l.title}</a>{/each}
				{/each}
			</aside>
		{/if}
		<main>{@render children()}</main>
	</div>
{/if}

<footer>
	Documentation for the Motu Discord bot. <a href="/terms/">Terms of Service</a> · <a href="/privacy/">Privacy Policy</a>
</footer>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: var(--glass);
		backdrop-filter: saturate(180%) blur(20px);
		-webkit-backdrop-filter: saturate(180%) blur(20px);
		border-bottom: 1px solid var(--line);
	}
	.bar {
		max-width: 1200px;
		margin: 0 auto;
		height: 52px;
		padding: 0 1.25rem;
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-weight: 650;
		color: var(--text);
		font-size: 1.05rem;
	}
	.brand:hover {
		text-decoration: none;
	}
	.links {
		display: flex;
		gap: 1.2rem;
		margin-left: auto;
		font-size: 0.9rem;
		white-space: nowrap;
	}
	.links a {
		color: var(--muted);
	}
	.links a.on,
	.links a:hover {
		color: var(--text);
		text-decoration: none;
	}
	.icon {
		border: 0;
		background: none;
		color: var(--muted);
		font-size: 1.15rem;
		cursor: pointer;
		padding: 0.3rem;
	}
	.icon:hover {
		color: var(--text);
	}
	.menu {
		display: none;
	}

	.shell {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 1.25rem;
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		gap: 3rem;
	}
	aside {
		position: sticky;
		top: 52px;
		align-self: start;
		max-height: calc(100vh - 52px);
		overflow-y: auto;
		padding: 2rem 0;
		display: flex;
		flex-direction: column;
	}
	aside a {
		color: var(--muted);
		padding: 0.3rem 0.7rem;
		border-radius: 8px;
		font-size: 0.93rem;
	}
	aside a:hover {
		color: var(--text);
		text-decoration: none;
	}
	aside a.on {
		background: var(--accent-soft);
		color: var(--accent);
		font-weight: 600;
	}
	aside h4 {
		margin: 1.4rem 0 0.3rem 0.7rem;
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--muted);
	}
	main {
		padding: 3rem 0 4rem;
		max-width: 760px;
		min-width: 0;
	}
	footer {
		text-align: center;
		color: var(--muted);
		font-size: 0.85rem;
		padding: 3rem 1rem;
		border-top: 1px solid var(--line);
	}

	.shell.solo {
		grid-template-columns: minmax(0, 760px);
		justify-content: center;
	}
	.drawer {
		display: flex;
		flex-direction: column;
		padding: 0.5rem 1.25rem 1.2rem;
		max-height: calc(100vh - 52px);
		overflow-y: auto;
		border-top: 1px solid var(--line);
	}
	.drawer a {
		color: var(--muted);
		padding: 0.25rem 0.7rem;
		font-size: 0.93rem;
	}
	.drawer a.on {
		color: var(--accent);
		font-weight: 600;
	}
	.drawer a.top {
		color: var(--text);
		font-weight: 600;
		margin-top: 0.8rem;
	}

	@media (max-width: 900px) {
		.shell {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.links,
		aside {
			display: none;
		}
		.menu {
			display: block;
		}
		.bar {
			gap: 0.8rem;
		}
		.brand {
			margin-right: auto;
		}
		main {
			padding-top: 1.5rem;
		}
	}
	@media (min-width: 901px) {
		.drawer {
			display: none;
		}
	}
</style>
