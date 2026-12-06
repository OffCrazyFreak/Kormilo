/** Puts `secret` into an empty BETTER_AUTH_SECRET line and leaves every other line, and a secret that is already set, alone. */
export function fillSecret(text: string, secret: string): string {
	return text.replace(
		/^BETTER_AUTH_SECRET=[ \t]*$/m,
		`BETTER_AUTH_SECRET=${secret}`,
	);
}
