<script>
	import { onMount } from 'svelte';
	import * as THREE from 'three';
	import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
	import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

	/** @type {HTMLCanvasElement} */
	let canvas;
	let loaded = $state(false);
	let progress = $state(0);

	onMount(() => {
		const renderer = new THREE.WebGLRenderer({
			canvas,
			antialias: true,
			alpha: true,
			powerPreference: 'high-performance'
		});
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		renderer.toneMappingExposure = 1.05;

		const scene = new THREE.Scene();

		const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
		camera.position.set(0, 0, 6);

		// Soft studio environment for physically based materials.
		const pmrem = new THREE.PMREMGenerator(renderer);
		scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

		// Key + rim lighting to give the model presence.
		const key = new THREE.DirectionalLight(0xffffff, 2.4);
		key.position.set(3, 5, 4);
		scene.add(key);
		const rim = new THREE.DirectionalLight(0x9bb8ff, 1.4);
		rim.position.set(-4, 2, -3);
		scene.add(rim);
		scene.add(new THREE.AmbientLight(0xffffff, 0.35));

		// The model lives in a pivot group so we can rotate/translate it cleanly.
		const pivot = new THREE.Group();
		scene.add(pivot);

		// ---- Scroll state ----------------------------------------------------
		let scrollProgress = 0; // 0 at top of page, 1 at the bottom
		const updateScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			scrollProgress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
		};
		updateScroll();
		window.addEventListener('scroll', updateScroll, { passive: true });

		// 3/4 view: start the model angled so we see front + side + a touch of top.
		const BASE_ROT_Y = -Math.PI / 4.6;
		const BASE_ROT_X = 0.18;
		const BASE_ROT_Z = -0.42; // diagonal tilt
		const SCROLL_SPINS = 0.6; // full turns across the whole page

		let modelReady = false;
		let targetRotY = BASE_ROT_Y;
		let currentRotY = BASE_ROT_Y;
		let currentDrift = 0;

		// ---- Load the model --------------------------------------------------
		const loader = new GLTFLoader();
		loader.load(
			'/dijie.glb',
			(gltf) => {
				const model = gltf.scene;

				// Center the model on the origin and normalize its scale.
				const box = new THREE.Box3().setFromObject(model);
				const size = box.getSize(new THREE.Vector3());
				const center = box.getCenter(new THREE.Vector3());
				model.position.sub(center);

				const maxDim = Math.max(size.x, size.y, size.z) || 1;
				const targetSize = 1.85;
				model.scale.setScalar(targetSize / maxDim);

				pivot.add(model);
				pivot.rotation.x = BASE_ROT_X;
				pivot.rotation.z = BASE_ROT_Z;
				modelReady = true;
				loaded = true;
			},
			(evt) => {
				if (evt.total) progress = Math.round((evt.loaded / evt.total) * 100);
			},
			(err) => {
				console.error('Failed to load model', err);
			}
		);

		// ---- Resize ----------------------------------------------------------
		const resize = () => {
			const w = window.innerWidth;
			const h = window.innerHeight;
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			// Pull the camera back a little on narrow screens so nothing clips.
			camera.position.z = w < 760 ? 7.6 : 6;
			camera.updateProjectionMatrix();
		};
		resize();
		window.addEventListener('resize', resize);

		// ---- Render loop -----------------------------------------------------
		let raf = 0;
		const render = () => {
			raf = requestAnimationFrame(render);

			if (modelReady) {
				// Rotation driven by scroll, plus a gentle idle spin.
				targetRotY = BASE_ROT_Y + scrollProgress * Math.PI * 2 * SCROLL_SPINS;
				currentRotY += (targetRotY - currentRotY) * 0.08;
				pivot.rotation.y = currentRotY;

				// Parallax: the model drifts upward far slower than the page scrolls,
				// so it appears to trail behind the foreground content.
				const targetDrift = scrollProgress * 1.6; // world units across full page
				currentDrift += (targetDrift - currentDrift) * 0.08;
				pivot.position.y = currentDrift;
			}

			renderer.render(scene, camera);
		};
		render();

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('scroll', updateScroll);
			window.removeEventListener('resize', resize);
			renderer.dispose();
			pmrem.dispose();
		};
	});
</script>

<canvas bind:this={canvas} class="scene"></canvas>

{#if !loaded}
	<div class="loader" aria-hidden="true">
		<span>{progress ? `${progress}%` : ''}</span>
	</div>
{/if}

<style>
	.scene {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100vh;
		display: block;
		z-index: 2;
		pointer-events: none;
	}

	.loader {
		position: fixed;
		inset: 0;
		display: grid;
		place-items: center;
		z-index: 1;
		font-family: var(--mono, monospace);
		font-size: 0.8rem;
		letter-spacing: 0.2em;
		color: rgba(244, 241, 234, 0.5);
		pointer-events: none;
	}
</style>
