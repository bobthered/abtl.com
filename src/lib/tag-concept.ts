export type TagDetails = {
	brand: string;
	cord: 'Black' | 'White';
	eyelet: 'Brass' | 'Zinc';
	line: string;
};

export type Pose = { angle: number; yaw: number; light: number };
const gold = ['#522605', '#e9ab46', '#ffedab', '#6c3209', '#e8ae42', '#fff7cb', '#8b4a0c'];
const silver = ['#384049', '#a4abb2', '#ffffff', '#515561', '#b4bdc9', '#ffffff', '#585864'];

const eyelet = (ctx: CanvasRenderingContext2D, metal: TagDetails['eyelet'], shine: number) => {
	const colors = metal === 'Brass' ? gold : silver;
	const bevel = ctx.createConicGradient(shine, 0, 0);
	colors.forEach((color, i) => bevel.addColorStop(i / (colors.length - 1), color));
	const rim = ctx.createRadialGradient(0, 0, 24, 0, 0, 53);
	['#120e0c', '#46382a', colors[2], colors[3], '#160d07'].forEach((color, i) =>
		rim.addColorStop(i / 4, color)
	);
	ctx.save();
	// The paper patch stays visible outside either metal rim on both faces.
	ctx.shadowColor = '#0005';
	ctx.shadowBlur = 4;
	ctx.shadowOffsetY = 2;
	const patch = ctx.createLinearGradient(-78, -78, 78, 78);
	patch.addColorStop(0, '#edc183');
	patch.addColorStop(0.52, '#cc914f');
	patch.addColorStop(1, '#ab6c30');
	ctx.fillStyle = patch;
	ctx.beginPath();
	ctx.arc(0, 0, 84, 0, Math.PI * 2);
	ctx.fill();
	ctx.shadowColor = '#000a';
	ctx.shadowBlur = 9;
	ctx.shadowOffsetY = 4;
	for (const [i, fill] of [rim, bevel, rim].entries()) {
		ctx.fillStyle = fill;
		ctx.beginPath();
		ctx.arc(0, 0, [53, 48, 34][i], 0, Math.PI * 2);
		ctx.fill();
		ctx.shadowColor = 'transparent';
	}
	ctx.globalCompositeOperation = 'destination-out';
	ctx.beginPath();
	ctx.arc(0, 0, 24, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
};

const lettering = (
	ctx: CanvasRenderingContext2D,
	text: string,
	y: number,
	size: number,
	tracking: number
) => {
	ctx.font = '600 ' + size + 'px "Inter Variable", sans-serif';
	ctx.textAlign = 'center';
	ctx.letterSpacing = tracking + 'px';
	ctx.fillText(text.toUpperCase(), tracking / 2, y, 600);
};

const printFace = (
	ctx: CanvasRenderingContext2D,
	paper: HTMLImageElement,
	details: TagDetails,
	isBack: boolean,
	light: number
) => {
	const brand = details.brand.trim() || 'Ridge';
	const line = details.line.trim() || 'Outdoor goods';
	if (isBack) {
		ctx.drawImage(paper, 0, 0, paper.width, paper.height * 0.33, -360, -120, 720, 1440);
		ctx.fillStyle = '#f8edce';
		lettering(ctx, brand, 320, 86, 14);
		lettering(ctx, line, 399, 29, 7);
		ctx.strokeStyle = '#d5b573';
		ctx.lineWidth = 2;
		// Nested ridge lines on the reverse echo the printed landscape.
		for (let j = 0; j < 53; j++) {
			ctx.beginPath();
			for (let i = -364; i <= 364; i += 4) {
				const y =
					720 +
					j * 13 -
					112 * Math.cos(i / 107 + j / 32) -
					29 * Math.sin(i / 42 - j / 20) -
					20 * Math.cos(i / 67);
				ctx.lineTo(i, y);
			}
			ctx.stroke();
		}
	} else {
		ctx.drawImage(paper, -360, -120, 720, 1440);
		ctx.fillStyle = '#fffdf1';
		lettering(ctx, brand, 230, 113, 25);
		lettering(ctx, line, 308, 27, 8);
	}
	const glint = ctx.createLinearGradient(-620 + light * 475, 0, 620 + light * 475, 620);
	glint.addColorStop(0, '#ffead200');
	glint.addColorStop(0.34, '#fffbd600');
	glint.addColorStop(0.5, '#ffe6a950');
	glint.addColorStop(0.65, '#fffbd600');
	glint.addColorStop(1, '#ffffff00');
	ctx.save();
	ctx.globalCompositeOperation = 'overlay';
	ctx.fillStyle = glint;
	ctx.fillRect(-360, -120, 720, 1440);
	ctx.restore();
};

const stringLoop = (
	ctx: CanvasRenderingContext2D,
	dx: number,
	dy: number,
	color: TagDetails['cord']
) => {
	const length = Math.hypot(dx, dy);
	const isWhite = color === 'White';
	ctx.save();
	ctx.rotate(Math.atan2(dy, dx) + Math.PI / 2);
	for (const side of [-1, 1]) {
		const strand = new Path2D();
		strand.moveTo(side * 2, 5);
		strand.bezierCurveTo(side * 16, -25, side * 8, -88, side * 13, -length);
		ctx.lineCap = 'round';
		ctx.shadowColor = '#0007';
		ctx.shadowOffsetX = 2;
		ctx.shadowOffsetY = 3;
		ctx.shadowBlur = 5;
		ctx.lineWidth = 16;
		ctx.strokeStyle = isWhite ? '#968979' : '#0d1221';
		ctx.stroke(strand);
		ctx.shadowColor = 'transparent';
		ctx.strokeStyle = isWhite ? '#f8f7ea' : '#282e38';
		ctx.lineWidth = 12;
		ctx.stroke(strand);
		ctx.lineWidth = 6;
		ctx.setLineDash([1, 6]);
		ctx.strokeStyle = isWhite ? '#bbae9c' : '#080a10';
		ctx.stroke(strand);
		ctx.setLineDash([]);
		ctx.translate(-3, 0);
		ctx.lineWidth = 3;
		ctx.strokeStyle = isWhite ? '#ffffffad' : '#ffffff38';
		ctx.stroke(strand);
		ctx.translate(3, 0);
	}
	ctx.restore();
};

export const drawTag = (
	ctx: CanvasRenderingContext2D,
	paper: HTMLImageElement,
	details: TagDetails,
	pose: Pose,
	pivotX: number,
	pivotY: number,
	scale: number,
	cordX: number,
	depthScale: number
) => {
	const projection = Math.cos(pose.yaw);
	ctx.save();
	ctx.translate(pivotX, pivotY);
	ctx.scale(scale, scale);
	ctx.save();
	ctx.rotate(pose.angle);
	const profile = new Path2D('M-242 -120 L242 -120 L360 -2 V1320 H-360 V-2 Z');
	const depth = 12 * Math.sin(pose.yaw);
	// Layered cardstock edge stays visible as the face goes edge-on.
	ctx.save();
	ctx.shadowColor = '#0a102757';
	ctx.shadowBlur = 0.038 * depthScale;
	ctx.shadowOffsetX = 0.012 * depthScale;
	ctx.shadowOffsetY = 0.025 * depthScale;
	for (let i = 0; i <= 6; i++) {
		ctx.save();
		ctx.translate(depth * (i / 6 - 0.5), 0);
		ctx.scale(Math.max(0.003, Math.abs(projection)), 1);
		ctx.fillStyle = i === 0 ? '#353540' : i === 4 ? '#a49578' : '#e5d7bb';
		ctx.fill(profile);
		ctx.restore();
		ctx.shadowColor = 'transparent';
	}
	ctx.restore();
	ctx.translate(depth * 0.5, 0);
	ctx.scale(Math.max(0.003, Math.abs(projection)), 1);
	ctx.clip(profile);
	printFace(ctx, paper, details, projection < 0, pose.light);
	eyelet(ctx, details.eyelet, pose.light);
	ctx.restore();
	stringLoop(ctx, (cordX - pivotX) / scale, -(pivotY + 30) / scale, details.cord);
	ctx.restore();
};
