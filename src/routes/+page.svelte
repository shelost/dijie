<script>
	import Scene from '$lib/Scene.svelte';
	import { onMount } from 'svelte';

	// Drives the load-in choreography: model floats up, then the title,
	// then the header slides in. Triggered when the model reports ready.
	let entered = $state(false);

	onMount(() => {
		// Safety net so content still reveals if the model never loads.
		const t = setTimeout(() => (entered = true), 4500);
		return () => clearTimeout(t);
	});
</script>

<!-- The 3D model: fixed, centered, behind the content. -->
<Scene onReady={() => (entered = true)} />

<main class:entered>
	<header class="topbar">
		<span class="wordmark">dijie</span>
		<nav>
			<a href="#craft">Craft</a>
			<a href="#detail">Detail</a>
		</nav>
	</header>

	<!-- Hero: small kicker up top, oversized wordmark behind the model. -->
	<section class="hero">
		<p class="kicker">life looks better with</p>
		<h1 class="brand">dijie</h1>
		<div class="scroll-cue">
			<span>scroll</span>
			<span class="line"></span>
		</div>
	</section>

	<!-- Scrolling content drives the rotation + parallax. -->
	<section id="craft" class="panel">
		<p class="eyebrow">01 — Craft</p>
		<h2>Engineered to be turned over in the hand.</h2>
		<p class="body">
			Every angle was considered. Scroll, and the form rotates with you — a slow,
			deliberate reveal of a piece designed from all sides.
		</p>
	</section>

	<section id="detail" class="panel right">
		<p class="eyebrow">02 — Detail</p>
		<h2>The details you feel before you see.</h2>
		<p class="body">
			Materials, weight, balance. dijie obsesses over the parts most people never
			notice — because that is exactly what you notice.
		</p>
	</section>

	<section class="panel center">
		<h2 class="closing">life looks better with dijie.</h2>
		<a class="cta" href="#top">Discover the collection</a>
	</section>

	<footer>
		<span>© dijie</span>
		<span>Made for the curious.</span>
	</footer>
</main>

<style>
	main {
		position: relative;
	}

	.topbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 3;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.4rem clamp(1.2rem, 4vw, 3rem);
		mix-blend-mode: difference;
	}

	.wordmark {
		font-family: var(--serif);
		font-weight: 500;
		font-size: 1.25rem;
		letter-spacing: 0.02em;
	}

	nav {
		display: flex;
		gap: 1.6rem;
	}

	nav a {
		color: var(--ink);
		text-decoration: none;
		font-size: 0.85rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		opacity: 0.8;
	}

	nav a:hover {
		opacity: 1;
	}

	/* ---- Hero ---------------------------------------------------------- */
	.hero {
		position: relative;
		z-index: 1; /* behind the 3D model (canvas is z-index 2) */
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 0 1.2rem;
		pointer-events: none;
	}

	.kicker {
		position: absolute;
		top: clamp(5.5rem, 15vh, 9rem);
		left: 50%;
		transform: translateX(-50%);
		margin: 0;
		white-space: nowrap;
		font-family: var(--serif);
		font-style: italic;
		font-size: clamp(1.1rem, 3.4vw, 2.1rem);
		letter-spacing: 0.01em;
		color: rgba(244, 241, 234, 0.82);
		text-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
	}

	.brand {
		margin: 0;
		font-family: var(--serif);
		font-weight: 400;
		font-size: clamp(7rem, 50vw, 32rem);
		line-height: 0.82;
		letter-spacing: -0.03em;
		text-shadow: 0 10px 70px rgba(0, 0, 0, 0.55);
	}

	.scroll-cue {
		position: absolute;
		bottom: 2.4rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.7rem;
		font-family: var(--mono);
		font-size: 0.7rem;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.scroll-cue .line {
		width: 1px;
		height: 46px;
		background: linear-gradient(var(--muted), transparent);
		animation: drop 2.2s ease-in-out infinite;
	}

	@keyframes drop {
		0% { transform: scaleY(0); transform-origin: top; }
		45% { transform: scaleY(1); transform-origin: top; }
		55% { transform: scaleY(1); transform-origin: bottom; }
		100% { transform: scaleY(0); transform-origin: bottom; }
	}

	/* ---- Scrolling panels ---------------------------------------------- */
	.panel {
		position: relative;
		z-index: 3; /* in front of the model so copy stays readable */
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1rem;
		max-width: 30rem;
		padding: 0 clamp(1.4rem, 6vw, 6rem);
	}

	.panel.right {
		margin-left: auto;
		text-align: right;
		align-items: flex-end;
	}

	.panel.center {
		max-width: none;
		align-items: center;
		text-align: center;
	}

	.eyebrow {
		margin: 0;
		font-family: var(--mono);
		font-size: 0.72rem;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.panel h2 {
		margin: 0;
		font-family: var(--serif);
		font-weight: 400;
		font-size: clamp(1.8rem, 4.2vw, 3rem);
		line-height: 1.05;
		letter-spacing: -0.015em;
	}

	.body {
		margin: 0;
		font-size: 1.02rem;
		line-height: 1.65;
		color: rgba(244, 241, 234, 0.78);
	}

	.closing {
		font-style: italic;
		font-weight: 300 !important;
		max-width: 18ch;
	}

	.cta {
		margin-top: 1.6rem;
		display: inline-block;
		padding: 0.85rem 1.6rem;
		border: 1px solid rgba(244, 241, 234, 0.3);
		border-radius: 999px;
		color: var(--ink);
		text-decoration: none;
		font-size: 0.82rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		backdrop-filter: blur(6px);
		transition: background 0.3s ease, border-color 0.3s ease;
	}

	.cta:hover {
		background: rgba(244, 241, 234, 0.1);
		border-color: rgba(244, 241, 234, 0.6);
	}

	footer {
		position: relative;
		z-index: 3;
		display: flex;
		justify-content: space-between;
		padding: 2rem clamp(1.4rem, 6vw, 6rem) 2.4rem;
		font-family: var(--mono);
		font-size: 0.72rem;
		letter-spacing: 0.1em;
		color: var(--muted);
	}

	/* ---- Load-in choreography ------------------------------------------
	   Sequence after the model floats up: title floats up, then the header
	   elements slide down into place one after another. */
	.kicker {
		opacity: 0;
		transform: translate(-50%, 30px);
	}
	.brand {
		opacity: 0;
		transform: translateY(36px);
	}
	.wordmark,
	nav a {
		opacity: 0;
		transform: translateY(-26px);
	}
	.scroll-cue {
		opacity: 0;
		transform: translateY(16px);
	}

	main.entered :is(.kicker, .brand, .wordmark, nav a, .scroll-cue) {
		opacity: 1;
		transition:
			opacity 0.9s ease,
			transform 1s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	/* title floats up first */
	main.entered .kicker {
		transform: translate(-50%, 0);
		transition-delay: 0.7s;
	}
	main.entered .brand {
		transform: translateY(0);
		transition-delay: 0.82s;
	}
	/* then the header slides in, sequentially from the top */
	main.entered .wordmark {
		transform: translateY(0);
		transition-delay: 1.55s;
	}
	main.entered nav a:nth-of-type(1) {
		transform: translateY(0);
		transition-delay: 1.7s;
	}
	main.entered nav a:nth-of-type(2) {
		transform: translateY(0);
		transition-delay: 1.85s;
	}
	main.entered .scroll-cue {
		transform: translateY(0);
		transition-delay: 2.05s;
	}

	@media (prefers-reduced-motion: reduce) {
		:is(.brand, .wordmark, nav a, .scroll-cue) {
			opacity: 1 !important;
			transform: none !important;
		}
		.kicker {
			opacity: 1 !important;
			transform: translateX(-50%) !important;
		}
	}
</style>
