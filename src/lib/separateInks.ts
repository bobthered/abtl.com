export const separateInks = (source: HTMLImageElement, width: number, height: number) => {
	// Illustrative process separations. The brightest channel sets the common black plate.
	const surface = new OffscreenCanvas(width, height);
	const context = surface.getContext('2d');
	if (!context) return [];
	context.drawImage(source, 0, 0, width, height);
	const { data } = context.getImageData(0, 0, width, height);
	const planes = Array.from({ length: 4 }, () => new ImageData(width, height));
	for (let i = 0; i < data.length; i += 4) {
		const peak = Math.max(data[i], data[i + 1], data[i + 2]);
		for (let channel = 0; channel < 4; channel++) {
			const ink = planes[channel].data;
			if (!data[i + 3]) continue;
			ink[i] = ink[i + 1] = ink[i + 2] = channel === 3 ? peak : 255;
			if (channel < 3 && peak) ink[i + channel] = (data[i + channel] * 255) / peak;
			ink[i + 3] = data[i + 3];
		}
	}
	return planes.map((plane) => {
		const layer = new OffscreenCanvas(width, height);
		layer.getContext('2d')?.putImageData(plane, 0, 0);
		return layer;
	});
};
