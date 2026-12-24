import type { Attachment } from 'svelte/attachments';

type DismissOutsideOptions = {
	contentSelector?: string;
	onDismiss: () => void;
};

/** Dismiss only when a pointer gesture starts and ends outside the dialog content. */
export const dismissOutside =
	({ contentSelector, onDismiss }: DismissOutsideOptions): Attachment<HTMLElement> =>
	(element) => {
		let isPointerDownOutside = false;
		const isOutside = ({ target, clientX, clientY }: MouseEvent) => {
			if (contentSelector) return target instanceof Element && !target.closest(contentSelector);
			// Native backdrops retarget clicks to the dialog, including clicks on its padding.
			if (target !== element) return false;
			const bounds = element.getBoundingClientRect();
			return (
				clientX < bounds.left ||
				clientX >= bounds.right ||
				clientY < bounds.top ||
				clientY >= bounds.bottom
			);
		};
		const onClick = (event: MouseEvent) => {
			const isDismissal = isPointerDownOutside && isOutside(event);
			isPointerDownOutside = false;
			if (!isDismissal) return;
			event.stopPropagation();
			onDismiss();
		};
		const onPointerCancel = () => {
			isPointerDownOutside = false;
		};
		const onPointerDown = (event: PointerEvent) => {
			isPointerDownOutside = event.isPrimary && event.button === 0 && isOutside(event);
		};
		element.addEventListener('click', onClick);
		element.addEventListener('pointercancel', onPointerCancel);
		element.addEventListener('pointerdown', onPointerDown);
		return () => {
			element.removeEventListener('click', onClick);
			element.removeEventListener('pointercancel', onPointerCancel);
			element.removeEventListener('pointerdown', onPointerDown);
		};
	};
