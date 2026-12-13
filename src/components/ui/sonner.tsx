"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";
import { useResolvedTheme } from "@/lib/theme/theme-mode";

// Toasts are white with navy text in the light theme and navy with white text in the dark one. Sonner draws the action button in the toast's opposite colours, so it comes out navy with white text on a white toast and white with navy text on a navy one.
// Important, because sonner sets its own `--normal-*` colours on the same element with a more specific selector.
const TOAST_COLORS =
	"[--normal-bg:var(--paper)]! [--normal-text:var(--ink)]! [--normal-border:var(--ink)]! dark:[--normal-bg:#002c78]! dark:[--normal-text:#ffffff]! dark:[--normal-border:rgb(255_255_255/0.35)]!";

// Sonner's focus ring is 40 % black, which disappears on a navy toast; two rings in the toast's own colours show on both.
const FOCUS_RING =
	"[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:focus-visible:[box-shadow:0_0_0_2px_var(--normal-bg),0_0_0_4px_var(--normal-text)]!";

// Same two rings on the toast card itself, for a keyboard user who tabs to it.
const CARD_FOCUS_RING =
	"[&:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])]:focus-visible:[box-shadow:0_0_0_2px_var(--normal-bg),0_0_0_4px_var(--normal-text)]!";

// A toast at the top right sits below the site header (64 px, 80 px from lg) and the 56 px phone top bar instead of over their buttons. A toast at the top centre keeps Sonner's own offset (24 px, 16 px on a phone) plus the notch. Sonner sets the font and the offset on the list itself, so both are overridden there.
const TOASTER_LIST =
	"font-sans! data-[y-position=top]:data-[x-position=right]:top-[calc(4.5rem+env(safe-area-inset-top))]! lg:data-[y-position=top]:data-[x-position=right]:top-[calc(5.5rem+env(safe-area-inset-top))]! data-[y-position=top]:data-[x-position=center]:top-[calc(var(--offset-top)+env(safe-area-inset-top))]! max-[600px]:data-[y-position=top]:data-[x-position=center]:top-[calc(var(--mobile-offset-top)+env(safe-area-inset-top))]!";

// Sonner's own colours (the rich types, the spinner, loading toasts) follow this theme. It is always "light" or "dark", never "system", because Sonner keeps a device listener once it has seen "system".
function Toaster({ ...props }: ToasterProps) {
	const theme = useResolvedTheme();

	return (
		<Sonner
			theme={theme}
			position="top-center"
			richColors
			className={`toaster group ${TOAST_COLORS} ${TOASTER_LIST}`}
			// Every toast except success, error, info and warning, which keep Sonner's own colours because `richColors` is on.
			toastOptions={{
				classNames: {
					toast: CARD_FOCUS_RING,
					closeButton: `[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!border-(--normal-border) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!bg-(--normal-bg) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!text-(--normal-text) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:hover:!bg-(--normal-bg) [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:hover:!text-(--normal-text) ${FOCUS_RING}`,
					actionButton: FOCUS_RING,
					description:
						"[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!text-(--normal-text)/80",
					cancelButton: `[[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!bg-(--normal-text)/15 [[data-sonner-toast]:not([data-type=success],[data-type=error],[data-type=info],[data-type=warning])_&]:!text-(--normal-text) ${FOCUS_RING}`,
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
