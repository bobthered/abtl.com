// The outer photos reach the edges of the viewport. Eight closer photos cross the type.
const period = 94000;
const turn = Math.PI * 2;

const pose = (index: number, phase: number, width: number, height: number) => {
	const isInner = index >= 16;
	const slot = isInner ? index - 16 : index;
	const angle = ((slot + (isInner ? 0.34 : 0.08)) * turn) / (isInner ? 8 : 16) + phase;
	const depth = Math.cos(index * 2.4 + phase * 2);
	const drift = Math.sin(phase * 3 + index * 4);
	const isCompact = width < 760;
	// Two tracks reach the edges of a phone without crossing the actions.
	const track = index < 12 ? -1 : 1;
	const lane = (((index % 12) + 0.5) * turn) / 12 + track * 2 * phase;
	const radius = isInner ? 0.305 + 0.062 * drift : 0.477 + 0.021 * Math.cos(index * 3 + phase);
	const rise = isInner ? 0.251 + 0.059 * drift : 0.39 + 0.027 * Math.sin(index * 2 + phase);
	const x = isCompact
		? width * 0.35 * Math.asin(0.99 * Math.cos(lane))
		: width * Math.cos(angle) * radius;
	const y = isCompact
		? track * (height / 2 - 94 + 42 * Math.tanh(4 * Math.sin(lane))) + 8 * drift
		: height * rise * Math.sin(angle);
	const twist = Math.sin(angle + index * 5) * 10;
	const yaw = 31 * Math.sin(2 * angle + index * 1.2);
	const pitch = Math.cos(angle + index) * 15;
	const z = depth * (isCompact ? 89 : 206);
	return {
		transform: `translate3d(${x}px,${y}px,0) perspective(900px) translateZ(${z}px) rotateX(${pitch}deg) rotateY(${yaw}deg) rotateZ(${twist}deg)`
	};
};

export const createOrbit = (stage: HTMLDivElement) => {
	const cards = Array.from(stage.querySelectorAll<HTMLButtonElement>('button'));
	const motion = matchMedia('(prefers-reduced-motion: reduce)');
	let animations: Animation[] = [];
	let arrivals: Animation[] = [];
	let isHovered = false;
	let isInView = true;
	let isPaused = false;
	let lastScroll = scrollY;
	let size = '';
	const sync = () => {
		const isStill =
			motion.matches ||
			isPaused ||
			document.hidden ||
			!isInView ||
			!!stage.querySelector(':focus-visible');
		for (const animation of animations) {
			animation.updatePlaybackRate(isHovered ? 0.1 : 1);
			if (isStill) animation.pause();
			else animation.play();
		}
		if (isStill) arrivals.forEach((animation) => animation.finish());
	};
	const layout = () => {
		const width = stage.clientWidth,
			height = stage.clientHeight;
		const next = width + 'x' + height;
		if (size === next || !width || !height) return;
		const isInitial = !size;
		size = next;
		const time = Number(animations[0]?.currentTime ?? 0);
		animations.forEach((animation) => animation.cancel());
		arrivals.forEach((animation) => animation.cancel());
		arrivals = [];
		animations = cards.map((card, index) => {
			const frames = Array.from({ length: 121 }, (_, n) =>
				pose(index, (turn * n) / 120, width, height)
			);
			const orbit = card.animate(frames, { duration: period, iterations: Infinity });
			orbit.currentTime = time;
			if (isInitial && !motion.matches) {
				const duration = 780;
				const delay = 18 * index;
				const entry = pose(index, -0.32, width, height);
				const end = pose(index, ((delay + duration) / period) * turn, width, height);
				arrivals.push(
					card.animate(
						[
							{ transform: entry.transform + ' scale(.55)', opacity: 0 },
							{ ...end, opacity: 1 }
						],
						{
							duration,
							delay,
							easing: 'cubic-bezier(.2,.76,.26,1)',
							fill: 'backwards'
						}
					)
				);
			}
			return orbit;
		});
		sync();
	};
	const hover = (event: PointerEvent) => {
		isHovered =
			event.type === 'pointerover' &&
			event.pointerType !== 'touch' &&
			!!(event.target as Element).closest('button');
		sync();
	};
	const scroll = () => {
		const delta = scrollY - lastScroll;
		lastScroll = scrollY;
		if (!isInView || motion.matches || isPaused || stage.querySelector(':focus-visible')) return;
		for (const animation of animations) {
			animation.currentTime = (Number(animation.currentTime) + delta * 14 + period) % period;
		}
	};
	const resize = new ResizeObserver(layout);
	const view = new IntersectionObserver(([entry]) => {
		isInView = entry.isIntersecting;
		sync();
	});
	layout();
	resize.observe(stage);
	view.observe(stage);
	stage.addEventListener('pointerover', hover);
	stage.addEventListener('pointerout', hover);
	stage.addEventListener('focusin', sync);
	stage.addEventListener('focusout', sync);
	document.addEventListener('visibilitychange', sync);
	motion.addEventListener('change', sync);
	window.addEventListener('scroll', scroll, { passive: true });
	return {
		pause: (isStopped: boolean) => {
			isPaused = isStopped;
			sync();
		},
		destroy: () => {
			resize.disconnect();
			view.disconnect();
			stage.removeEventListener('pointerover', hover);
			stage.removeEventListener('pointerout', hover);
			stage.removeEventListener('focusin', sync);
			stage.removeEventListener('focusout', sync);
			document.removeEventListener('visibilitychange', sync);
			motion.removeEventListener('change', sync);
			window.removeEventListener('scroll', scroll);
			[...animations, ...arrivals].forEach((animation) => animation.cancel());
		}
	};
};
