<script>
	let { children } = $props();
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{@render children()}

<style>
	:global(:root) {
		--bg: #0b0b0f;
		--ink: #f4f1ea;
		--muted: rgba(244, 241, 234, 0.55);
		--serif: 'Instrument Serif', Georgia, 'Times New Roman', serif;
		--sans: 'Inter', system-ui, sans-serif;
		--mono: ui-monospace, 'SF Mono', monospace;
	}

	:global(*) {
		box-sizing: border-box;
	}

	:global(html) {
		scroll-behavior: smooth;
	}

	:global(body) {
		margin: 0;
		background: var(--bg);
		color: var(--ink);
		font-family: var(--sans);
		-webkit-font-smoothing: antialiased;
		overflow-x: hidden;
	}

	/* Ambient backdrop behind the fixed 3D canvas. */
	:global(body::before) {
		content: '';
		position: fixed;
		inset: 0;
		z-index: -1;
		background:
			radial-gradient(120% 90% at 50% 18%, #1b1d2b 0%, #0b0b0f 58%, #060608 100%);
	}
</style>
