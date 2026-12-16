import land from './land.json';

export const globePosition = (latitude: number, longitude: number, radius = 1) => {
	const lat = (latitude * Math.PI) / 180;
	const lon = (longitude * Math.PI) / 180;
	return [
		radius * Math.cos(lat) * Math.sin(lon),
		radius * Math.sin(lat),
		radius * Math.cos(lat) * Math.cos(lon)
	] as const;
};

// Fixed seeded jitter fills each original land sample's neighborhood without
// changing on re-renders or introducing per-frame randomization work.
export const continentPoints = land.flatMap(([latitude, longitude], index) => {
	let seed = Math.imul(index + 1, 0x9e3779b9) >>> 0;
	const random = () => {
		seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
		return seed / 4294967296;
	};
	const longitudeScale = Math.max(0.1, Math.cos((latitude * Math.PI) / 180));
	return Array.from({ length: 10 }, () => [
		Math.max(-89.9, Math.min(89.9, latitude + (random() - 0.5) * 2.4)),
		longitude + ((random() - 0.5) * 2.4) / longitudeScale
	]);
});
