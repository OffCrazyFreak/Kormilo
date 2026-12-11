"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

// Toasts are white with navy text in the light theme and navy with white text in the dark one. Sonner draws the action button in the toast's opposite colours, so it comes out navy with white text on a white toast and white with navy text on a navy one.
// Important, because sonner sets its own `--normal-*` colours on the same element with a more specific selector.
const TOAST_COLORS =
	"[--normal-bg:var(--paper)]! [--normal-text:var(--ink)]! [--normal-border:var(--ink)]! dark:[--normal-bg:#002c78]! dark:[--normal-text:#ffffff]! dark:[--normal-border:rgb(255_255_255/0.35)]!";

// The app has no theme switch yet; the theme script follows the system, so the toasts do too.
function Toaster({ ...props }: ToasterProps) {
	return (
		<Sonner
			theme="system"
			position="top-center"
			richColors
			className={`toaster group ${TOAST_COLORS}`}
			toastOptions={{
				classNames: {
					closeButton:
						"!border-(--normal-border) !bg-(--normal-bg) !text-(--normal-text) hover:!bg-(--normal-bg) hover:!text-(--normal-text)",
					cancelButton: "!bg-(--normal-text)/15 !text-(--normal-text)",
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
