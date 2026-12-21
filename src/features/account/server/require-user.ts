interface ISessionUser {
	id: string;
	name: string;
	email: string;
	image?: string | null;
}

/** Reads the signed-in user for the current request; the real one asks better-auth. */
export type SessionLookup = () => Promise<{ user: ISessionUser } | null>;

class UnauthorizedError extends Error {
	constructor() {
		super("Prijava je potrebna");
		this.name = "UnauthorizedError";
	}
}

// Route guards are only UX; every server function that touches account data calls this itself.
export async function requireSession<T>(
	lookup: () => Promise<T | null>,
): Promise<T> {
	const session = await lookup();

	if (!session) {
		throw new UnauthorizedError();
	}

	return session;
}

export async function requireUser(
	lookup: SessionLookup,
): Promise<ISessionUser> {
	return (await requireSession(lookup)).user;
}
