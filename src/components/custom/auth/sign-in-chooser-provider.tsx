import { type ReactNode, useCallback, useRef, useState } from "react";
import { SignInChooserContext } from "@/components/custom/auth/sign-in-chooser-context";
import SignInSheet from "@/components/custom/auth/sign-in-sheet";

interface ISignInChooserProviderProps {
	children: ReactNode;
}

// One sheet at the root, because a Prijava inside a closing menu or sidebar would take its own sheet down with it.
export default function SignInChooserProvider({
	children,
}: ISignInChooserProviderProps) {
	const [open, setOpen] = useState(false);
	const [returnTo, setReturnTo] = useState<string | undefined>();
	// The sheet has no trigger of its own, so focus goes back by hand to the Prijava that opened it.
	const opener = useRef<HTMLElement | null>(null);

	const openChooser = useCallback((to?: string) => {
		opener.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;
		setReturnTo(to);
		setOpen(true);
	}, []);

	return (
		<SignInChooserContext value={openChooser}>
			{children}
			<SignInSheet
				open={open}
				onOpenChange={setOpen}
				returnTo={returnTo}
				onCloseAutoFocus={(event) => {
					event.preventDefault();
					opener.current?.focus({ preventScroll: true });
				}}
			/>
		</SignInChooserContext>
	);
}
