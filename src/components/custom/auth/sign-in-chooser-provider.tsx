import { type ReactNode, useCallback, useState } from "react";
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

	const openChooser = useCallback((to?: string) => {
		setReturnTo(to);
		setOpen(true);
	}, []);

	return (
		<SignInChooserContext value={openChooser}>
			{children}
			<SignInSheet open={open} onOpenChange={setOpen} returnTo={returnTo} />
		</SignInChooserContext>
	);
}
