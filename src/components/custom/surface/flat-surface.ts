import { createContext, useContext } from "react";

const FlatSurfaceContext = createContext(false);

/** Wrap content that sits inside a container, so a visual or a feedback panel in it drops its own card. */
export const FlatSurface = FlatSurfaceContext.Provider;

export function useIsFlatSurface(): boolean {
	return useContext(FlatSurfaceContext);
}
