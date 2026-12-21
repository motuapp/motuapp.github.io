<script lang="ts">
	// A rounded card around a simple data table.
	let { head = [], rows }: { head?: string[]; rows: (string | number)[][] } = $props();
</script>

<div class="card table-wrap">
	<table>
		{#if head.length}<thead><tr>{#each head as h}<th>{h}</th>{/each}</tr></thead>{/if}
		<tbody>
			{#each rows as row}<tr>{#each row as cell}<td>{cell}</td>{/each}</tr>{/each}
		</tbody>
	</table>
</div>
