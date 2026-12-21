<script lang="ts">
	import { commands } from "../lib/commands";
	import { INVITE_URL } from "../lib/site";

	const count = (section: string) => commands.filter((c) => c.section === section).length;

	// One neutral line per top-level section; no section gets extra weight.
	const sections = [
		{ title: "Commands", text: `All ${commands.length} commands`, href: "/commands/" },
		{ title: "Economy", text: `${count("economy")} commands and guides`, href: "/economy/" },
		{ title: "Misc", text: `${count("misc")} commands`, href: "/misc/" },
		{ title: "Basics", text: "Amounts and rate limits", href: "/basics/" }
	];
</script>

<svelte:head>
	<title>Motu documentation</title>
	<meta name="description" content="Documentation for the Motu Discord bot: how to add it and how to use its commands." />
</svelte:head>

<section class="hero">
	<img class="mascot" src="/logo.svg" alt="Motu logo" width="132" height="132" />
	<h1>Motu documentation</h1>
	<p class="lead">Motu is a Discord bot. These pages cover how to add it to a server and how to use its commands.</p>
	<div class="cta">
		<a class="btn primary" href={INVITE_URL} rel="noopener">Add to Discord</a>
		<a class="btn" href="/getting-started/">Getting started</a>
	</div>
</section>

<section class="sections">
	{#each sections as s}
		<a class="item card" href={s.href}>
			<h3>{s.title}</h3>
			<p>{s.text}</p>
		</a>
	{/each}
</section>

<style>
	.hero {
		text-align: center;
		padding: 7rem 1.25rem 4rem;
		max-width: 820px;
		margin: 0 auto;
		background: radial-gradient(60% 60% at 50% 0%, var(--accent-soft), transparent);
	}
	.mascot {
		margin-bottom: 1.5rem;
	}
	.hero h1 {
		font-size: clamp(2.8rem, 8vw, 5.2rem);
		font-weight: 750;
		letter-spacing: -0.04em;
	}
	.hero .lead {
		margin: 1.5rem auto 0;
		max-width: 34rem;
	}
	.cta {
		display: flex;
		gap: 0.8rem;
		justify-content: center;
		margin-top: 2.2rem;
		flex-wrap: wrap;
	}
	.sections {
		max-width: 1000px;
		margin: 2rem auto 5rem;
		padding: 0 1.25rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
		gap: 1.2rem;
	}
	.item {
		padding: 1.8rem;
		color: var(--text);
		transition: transform 0.25s;
	}
	.item:hover {
		text-decoration: none;
		transform: translateY(-4px);
	}
	.item h3 {
		margin: 0 0 0.4rem;
	}
	.item p {
		margin: 0;
		color: var(--muted);
		font-size: 0.97rem;
	}
</style>
