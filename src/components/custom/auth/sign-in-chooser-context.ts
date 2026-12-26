import { createContext } from "react";

/** Opens the one Google or Apple sheet of the app; a no-op outside its provider. */
export const SignInChooserContext = createContext<(returnTo?: string) => void>(
	() => {},
);
