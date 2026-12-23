import randomId from "@/lib/random-id";

// Not the domain of deleted accounts, because this account still works; RFC 2606 reserves .invalid, so no mail can ever reach it.
const REPLACED_EMAIL_DOMAIN = "@replaced.invalid";

export function createReplacedEmail(): string {
	return `${randomId()}${REPLACED_EMAIL_DOMAIN}`;
}

export function isReplacedEmail(email: string): boolean {
	return email.endsWith(REPLACED_EMAIL_DOMAIN);
}
