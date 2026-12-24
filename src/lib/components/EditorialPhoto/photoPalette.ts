import { getContext, setContext } from 'svelte';
import { overlayColors, type StockColorId } from '../../data/stockColors.js';

type Tint = Exclude<StockColorId, 'white' | 'gray'>;
type Photo = { src: string; color?: StockColorId; update: (color: Tint) => void };

// OKLab coordinates of the stock swatches in layout.css, rounded to 0.001.
// Keep the same distances during SSR and hydration without measuring CSS colors.
const lab: Record<Tint, readonly [number, number, number]> = {
	'blue-dark': [0.63, -0.015, -0.099],
	'blue-light': [0.824, -0.028, -0.042],
	brown: [0.698, 0.053, 0.097],
	buff: [0.883, -0.006, 0.087],
	'green-dark': [0.674, -0.155, 0.102],
	'green-light': [0.766, -0.099, 0.077],
	ivory: [0.915, -0.007, 0.086],
	lilac: [0.778, 0.065, -0.036],
	manila: [0.923, 0.013, 0.069],
	orange: [0.714, 0.116, 0.116],
	pink: [0.793, 0.099, 0.027],
	red: [0.604, 0.212, 0.099],
	salmon: [0.853, 0.051, 0.064],
	yellow: [0.902, -0.021, 0.17],
	'fluorescent-green': [0.799, -0.214, 0.164],
	'fluorescent-orange': [0.732, 0.112, 0.148],
	'fluorescent-pink': [0.616, 0.252, -0.021],
	'fluorescent-red': [0.603, 0.209, 0.107],
	'fluorescent-yellow': [0.914, -0.058, 0.187]
};

const family = (id: Tint) => id.replace('fluorescent-', '').replace(/-(light|dark)$/, '');
const distance = (a: Tint, b: Tint) => {
	if (a === b) return 0;
	const [l, x, y] = lab[a];
	const [otherL, otherX, otherY] = lab[b];
	const delta = Math.hypot(l - otherL, x - otherX, y - otherY);
	return family(a) === family(b) ? Math.min(delta, 0.08) : delta;
};
const minimumDistance = 0.14;
const fixedTint = (color?: StockColorId) =>
	color === 'white' || color === 'gray' ? undefined : color;
const tints = overlayColors.map(({ id }) => id).filter((id): id is Tint => !!fixedTint(id));

const choose = (src: string, seed: number, neighbors: Tint[], used: Set<Tint>, current?: Tint) => {
	const score = (id: Tint) => Math.min(...neighbors.map((other) => distance(id, other)));
	if (current && score(current) >= minimumDistance) return current;
	const scores = tints.map(score);
	// If too many constraints meet, use the most distinct remaining stock.
	const threshold = Math.min(minimumDistance, Math.max(...scores));
	const distinct = tints.filter((_, i) => scores[i] >= threshold);
	const unused = distinct.filter((id) => !used.has(id));
	const available = unused.length ? unused : distinct;
	let hash = seed;
	for (const character of src) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
	return available[(hash >>> 0) % available.length];
};

export const createPhotoPalette = (seed: number) => {
	const assigned = new Map<string, Tint>();
	const recent: Tint[] = [];
	const used = new Set<Tint>();
	const photos = new Map<HTMLElement, Photo>();
	let observer: ResizeObserver | undefined;

	// In render order, the prior four cover a row and its neighbors in common grids.
	const assign = (src: string, color?: StockColorId) => {
		const fixed = fixedTint(color);
		const cached = assigned.get(src);
		if (!fixed && cached) return cached;
		const tint = fixed ?? choose(src, seed, recent, used);
		used.add(tint);
		if (!fixed) assigned.set(src, tint);
		recent.push(tint);
		if (recent.length > 4) recent.shift();
		return tint;
	};

	const reconcile = () => {
		const visible = Array.from(photos, ([node, photo]) => ({
			photo,
			box: node.getBoundingClientRect(),
			scope: node.closest('dialog')
		})).filter(({ box }) => box.width && box.height);
		// Combine the neighbors of all copies so a carousel's repeated slide stays in sync.
		const neighbors = new Map<string, Set<Photo>>();
		const connect = (photo: Photo, neighbor: Photo) => {
			if (fixedTint(photo.color) || (photo.src === neighbor.src && !fixedTint(neighbor.color)))
				return;
			const adjacent = neighbors.get(photo.src) ?? new Set<Photo>();
			adjacent.add(neighbor);
			neighbors.set(photo.src, adjacent);
		};
		for (const item of visible) {
			const { photo, box, scope } = item;

			const nearest = new Map<string, { gap: number; photo: Photo }>();
			for (const other of visible) {
				if (other.scope !== scope || other === item) continue;
				const b = other.box;
				const row = b.top < box.bottom && b.bottom > box.top;
				const column = b.left < box.right && b.right > box.left;
				if (row === column) continue;
				const direction = row
					? b.left < box.left
						? 'left'
						: 'right'
					: b.top < box.top
						? 'up'
						: 'down';
				const gap = row
					? Math.max(box.left - b.right, b.left - box.right)
					: Math.max(box.top - b.bottom, b.top - box.bottom);
				if (gap < (nearest.get(direction)?.gap ?? Infinity))
					nearest.set(direction, { gap, photo: other.photo });
			}
			for (const { photo: neighbor } of nearest.values()) {
				connect(photo, neighbor);
				connect(neighbor, photo);
			}
		}
		for (const [src, adjacent] of neighbors) {
			const nearby = Array.from(
				adjacent,
				(photo) => fixedTint(photo.color) ?? assigned.get(photo.src)!
			);
			const tint = choose(src, seed, nearby, used, assigned.get(src));
			used.add(tint);
			assigned.set(src, tint);
		}
		for (const photo of photos.values())
			photo.update(fixedTint(photo.color) ?? assigned.get(photo.src)!);
	};

	const register = (node: HTMLElement, photo: Photo) => {
		if (!fixedTint(photo.color)) assign(photo.src);
		photos.set(node, photo);
		observer ??= new ResizeObserver(reconcile);
		observer.observe(node);
		return () => {
			observer?.unobserve(node);
			photos.delete(node);
			if (photos.size === 0) observer?.disconnect();
		};
	};
	return { assign, register };
};

const context = Symbol('photo palette');
type PaletteGetter = () => ReturnType<typeof createPhotoPalette>;
export const providePhotoPalette = (get: PaletteGetter) => setContext(context, get);
export const getPhotoPalette = () => {
	const get = getContext<PaletteGetter | undefined>(context);
	if (get) return get;
	const standalone = createPhotoPalette(0);
	return () => standalone;
};
