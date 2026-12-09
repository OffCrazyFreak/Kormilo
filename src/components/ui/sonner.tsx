"use client";

import type { CSSProperties } from "react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

// Toasts use the brand pair (blue with white text in the light theme, the lighter blue with dark text in the dark one) instead of sonner's black and white.
const BRAND_COLORS = {
	"--normal-bg": "var(--primary)",
	"--normal-text": "var(--primary-foreground)",
	"--normal-border": "var(--primary)",
} as CSSProperties;

// The app has no theme switch yet; the theme script follows the system, so the toasts do too.
function Toaster({ ...props }: ToasterProps) {
	return (
		<Sonner
			theme="system"
			position="top-center"
			richColors
			className="toaster group"
			style={BRAND_COLORS}
			toastOptions={{
				classNames: {
					actionButton: "!bg-primary-foreground !text-primary",
					cancelButton: "!bg-primary-foreground/15 !text-primary-foreground",
				},
			}}
			{...props}
		/>
	);
}

export { Toaster };
