"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

// The app has no theme switch yet; the theme script follows the system, so the toasts do too.
function Toaster({ ...props }: ToasterProps) {
	return (
		<Sonner
			theme="system"
			position="top-center"
			richColors
			className="toaster group"
			{...props}
		/>
	);
}

export { Toaster };
