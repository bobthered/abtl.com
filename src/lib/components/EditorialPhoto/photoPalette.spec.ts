import { afterEach, expect, test, vi } from 'vitest';
import { createPhotoPalette } from './photoPalette.js';
import { overlayColors } from '../../data/stockColors.js';

afterEach(() => {
	vi.unstubAllGlobals();
});

test('pages share no color state and hydration reproduces the seeded choices', () => {
	const first = new Set<string>();
	for (let seed = 0; seed < 100; seed++) {
		const server = createPhotoPalette(seed);
		const client = createPhotoPalette(seed);
		const choices = Array.from({ length: 18 }, (_, i) => server.assign('photo' + i));
		first.add(choices[0]);
		for (const [i, tint] of choices.entries()) {
			expect(client.assign('photo' + i)).toBe(tint);
			expect(choices.slice(Math.max(0, i - 4), i)).not.toContain(tint);
		}
		expect(server.assign('photo0')).toBe(choices[0]);
	}
	expect(first.size).toBe(overlayColors.length);
});

test('avoid near matches, including alternate shades and identical reds', () => {
	for (let seed = 0; seed < 100; seed++) {
		const palette = createPhotoPalette(seed);
		expect(palette.assign('a', 'yellow')).toBe('yellow');
		expect(['fluorescent-yellow', 'yellow', 'ivory', 'buff', 'manila']).not.toContain(
			palette.assign('b', 'white')
		);
		expect(palette.assign('c', 'red')).toBe('red');
		expect(['red', 'fluorescent-red', 'fluorescent-pink', 'white', 'gray']).not.toContain(
			palette.assign('d', 'gray')
		);
	}
});

test('reflow coordinates repeated slides with fixed neighbors and ignores hidden photos', () => {
	let resize = () => {};
	const unobserve = vi.fn();
	vi.stubGlobal(
		'ResizeObserver',
		class {
			constructor(callback: () => void) {
				resize = callback;
			}
			observe = () => {};
			unobserve = unobserve;
			disconnect = () => {};
		}
	);
	const palette = createPhotoPalette(12);
	const original = palette.assign('repeat');
	const updates = new Map<number, string>();
	let isHidden = true;
	const register = (
		index: number,
		left: number,
		top: number,
		src: string,
		color?: typeof original
	) => {
		const node = {
			closest: () => null,
			getBoundingClientRect: () => {
				const size = index === 2 && isHidden ? 0 : 100;
				return { left, top, width: size, height: size, right: left + size, bottom: top + size };
			}
		} as unknown as HTMLElement;
		return palette.register(node, { src, color, update: (tint) => updates.set(index, tint) });
	};
	register(0, 0, 0, 'repeat');
	register(1, 300, 0, 'repeat');
	const remove = register(2, 300, 120, 'fixed', original);
	resize();
	expect(updates.get(0)).toBe(original);
	isHidden = false;
	resize();
	expect(updates.get(2)).toBe(original);
	expect(updates.get(1)).not.toBe(original);
	expect(updates.get(0)).toBe(updates.get(1));
	const changed = updates.get(1);
	remove();
	resize();
	expect(unobserve).toHaveBeenCalledOnce();
	expect(updates.get(1)).toBe(changed);
});
