"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

// Toasts are white with navy text in the light theme and navy with white text in the dark one. Sonner draws the action button in the toast's opposite colours, so it comes out navy with white text on a white toast and white with navy text on a navy one.
// The close, description and cancel overrides apply only to plain toasts (no data-type); success, error, info and warning keep Sonner's own colours because `richColors` is on.
// Important, because sonner sets its own `--normal-*` colours on the same element with a more specific selector.
const TOAST_COLORS =
	"[--normal-bg:var(--paper)]! [--normal-text:var(--ink)]! [--normal-border:var(--ink)]! dark:[--normal-bg:#002c78]! dark:[--normal-text:#ffffff]! dark:[--normal-border:rgb(255_255_255/0.35)]!";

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
						"[[data-sonner-toast]:not([data-type])_&]:!border-(--normal-border) [[data-sonner-toast]:not([data-type])_&]:!bg-(--normal-bg) [[data-sonner-toast]:not([data-type])_&]:!text-(--normal-text) [[data-sonner-toast]:not([data-type])_&]:hover:!bg-(--normal-bg) [[data-sonner-toast]:not([data-type])_&]:hover:!text-(--normal-text)",
					description:
						"[[data-sonner-toast]:not([data-type])_&]:!text-(--normal-text)/80",
					cancelButton:
						"[[data-sonner-toast]:not([data-type])_&]:!bg-(--normal-text)/15 [[data-sonner-toast]:not([data-type])_&]:!text-(--normal-text)",
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
