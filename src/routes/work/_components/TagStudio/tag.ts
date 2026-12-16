import { drawTag, type Pose, type TagDetails } from '#lib/tag-concept.js';

// Orthographic projection around the eyelet. Both faces rotate about the same
// vertical axis and the exposed paper edge follows the sine of that rotation.
const render = (
	surface: HTMLCanvasElement,
	paper: HTMLImageElement,
	details: TagDetails,
	pose: Pose
) => {
	const ctx = surface.getContext('2d');
	if (!ctx) return;
	const width = surface.clientWidth,
		height = surface.clientHeight;
	if (!width || !height) return;
	const density = Math.min(window.devicePixelRatio || 1, 2, 2400 / width);
	if (
		surface.width !== Math.round(width * density) ||
		surface.height !== Math.round(height * density)
	) {
		surface.width = Math.round(width * density);
		surface.height = Math.round(height * density);
	}
	ctx.setTransform(density, 0, 0, density, 0, 0);
	ctx.clearRect(0, 0, width, height);
	const scale = Math.min(
		(height * (width < 1024 ? 0.71 : 0.79)) / 1440,
		(width * (width < 768 ? 0.66 : 0.34)) / 720
	);
	const center = width * (width < 768 ? 0.53 : 0.733);
	const pivotX = center + height * 0.061,
		pivotY = height * (width < 1024 ? 0.142 : 0.178);
	drawTag(
		ctx,
		paper,
		details,
		pose,
		pivotX,
		pivotY,
		scale,
		center + height * 0.095,
		height * density
	);
};

export const suspendTag = (
	surface: HTMLCanvasElement,
	paper: HTMLImageElement,
	initial: TagDetails
) => {
	const motion = matchMedia('(prefers-reduced-motion: reduce)');
	const region = surface.parentElement!;
	let details = initial;
	let frame = 0;
	let isFrozen = false;
	let isBack = false;
	let target = 0;
	let previous = performance.now();
	const pose = {
		angle: motion.matches ? 0.172 : -0.11,
		yaw: motion.matches ? -0.08 : 0.85,
		light: -1
	};
	let spin = 0;
	let swing = 0;
	const draw = (now: number) => {
		frame = 0;
		const dt = Math.max(0.001, Math.min(0.032, (now - previous) / 1000));
		previous = now;
		const angle = 0.172 + target * 0.068;
		const yaw = (isBack ? Math.PI : 0) - 0.08 + target * 0.25;
		if (motion.matches) {
			Object.assign(pose, { angle: 0.172, yaw: (isBack ? Math.PI : 0) - 0.08, light: 0 });
			spin = swing = 0;
		} else if (!isFrozen) {
			// A damped pendulum for the cord and a faster torsion spring for the flip.
			swing += (54 * (angle - pose.angle) - 5.6 * swing) * dt;
			spin += (112 * (yaw - pose.yaw) - 18 * spin) * dt;
			pose.angle += swing * dt;
			pose.yaw += spin * dt;
			pose.light += (target - pose.light) * Math.min(1, dt * 6);
			if (
				Math.abs(pose.angle - angle) +
					Math.abs(pose.yaw - yaw) +
					Math.abs(pose.light - target) +
					Math.abs(swing) +
					Math.abs(spin) >
				0.001
			)
				frame = requestAnimationFrame(draw);
		}
		render(surface, paper, details, pose);
		if (isFrozen) surface.dispatchEvent(new Event('artworkupdate'));
	};
	const request = () => {
		if (!frame) frame = requestAnimationFrame(draw);
	};
	const aim = (event: PointerEvent) => {
		if (isFrozen || motion.matches || event.pointerType === 'touch') return;
		const bounds = surface.getBoundingClientRect();
		const u = (event.clientX - bounds.left) / bounds.width;
		target = Math.min(1, Math.max(-1, bounds.width < 768 ? u * 2 - 1 : u * 4 - 3));
		request();
	};
	const reset = () => {
		target = 0;
		request();
	};
	const resize = new ResizeObserver(request);
	resize.observe(surface);
	region.addEventListener('pointermove', aim);
	region.addEventListener('pointerleave', reset);
	motion.addEventListener('change', reset);
	draw(performance.now());
	return {
		destroy: () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			region.removeEventListener('pointermove', aim);
			region.removeEventListener('pointerleave', reset);
			motion.removeEventListener('change', reset);
		},
		update: (next: TagDetails, isReverse: boolean, isInspecting: boolean) => {
			details = next;
			isBack = isReverse;
			isFrozen = isInspecting;
			request();
		}
	};
};
