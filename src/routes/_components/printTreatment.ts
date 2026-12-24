import type { StockColorId } from '#lib/data/stockColors.js';

// Four inks keep adjacent plates distinct in one-, two- and three-column layouts.
export const printInks = [
	'blue-light',
	'salmon',
	'buff',
	'green-light'
] as const satisfies readonly StockColorId[];

// Put the halftone behind the cutout and offset the keyline like a second print pass.
export const printDisc =
	'top-1/2 bottom-auto left-1/2 -z-10 aspect-square w-1/2 -translate-1/2 rounded-full bg-current bg-[radial-gradient(circle,#1025364d_0.65px,transparent_1px)] bg-size-[4px_4px] mix-blend-normal after:absolute after:inset-0 after:-translate-x-[3%] after:translate-y-[2%] after:rounded-full after:ring-1 after:ring-ink/75 dark:after:ring-paper/80';
