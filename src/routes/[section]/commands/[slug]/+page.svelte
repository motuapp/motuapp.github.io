<script lang="ts">
	import { commandHref } from "../../../../lib/commands";

	let { data } = $props();
	const { command: c, prev, next } = $derived(data);
	const label = $derived(c.section === "economy" ? "Economy" : "Misc");
</script>

<svelte:head>
	<title>/{c.slug} · Motu</title>
	<meta name="description" content={c.summary} />
</svelte:head>

<p class="crumb"><a href="/{c.section}/">{label}</a> / Commands</p>
<h1>/{c.slug}</h1>
<p class="lead">{c.summary}</p>
{#if c.serverOnly}<span class="pill">Servers only</span>{/if}

<h2>Usage</h2>
<pre><code>{c.usage.join("\n")}</code></pre>

{#if c.options.length}
	<h2>Options</h2>
	<div class="card table-wrap">
		<table>
			<thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead>
			<tbody>
				{#each c.options as o}
					<tr>
						<td><code>{o.name}</code> {#if o.required}<span class="pill req">required</span>{/if}</td>
						<td>{o.type}</td>
						<td>{o.description}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}

<h2>Examples</h2>
<div class="card table-wrap">
	<table>
		<tbody>
			{#each c.examples as e}
				<tr><td><code>{e.command}</code></td><td>{e.note}</td></tr>
			{/each}
		</tbody>
	</table>
</div>

{#if c.notes?.length}
	<h2>Notes</h2>
	{#each c.notes as n}<p>{n}</p>{/each}
{/if}

{#if c.guide}
	<div class="callout">
		<p>Rules and details are on the <a href={c.guide.href}>{c.guide.title}</a> page.</p>
	</div>
{/if}

<nav class="pager">
	{#if prev}<a href={commandHref(prev)}>← /{prev.slug}</a>{:else}<span></span>{/if}
	{#if next}<a href={commandHref(next)}>/{next.slug} →</a>{/if}
</nav>

<style>
	.crumb {
		color: var(--muted);
		font-size: 0.9rem;
		margin: 0 0 0.8rem;
	}
	.pager {
		display: flex;
		justify-content: space-between;
		margin-top: 4rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--line);
	}
</style>
