<script lang="ts">
	import type { Snippet } from "svelte";

	// Highlighted note; `warn` switches to the orange style and should come with a text label.
	let { warn = false, children }: { warn?: boolean; children: Snippet } = $props();
</script>

<div class={["callout", warn && "warn"]}>{@render children()}</div>
