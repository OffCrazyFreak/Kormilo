/** Every badge id the app knows. Stored in the progress store and the user_badge table, so never rename one; the sync accepts only these. */
export const BADGE_IDS = [
	"uvod-gotov",
	"prvo-podrucje",
	"sto-pitanja",
	"serija-20",
	"tjedan-ucenja",
	"svi-predmeti-80",
	"prvi-polozen-ispit",
	"sve-lekcije",
] as const;

export type BadgeId = (typeof BADGE_IDS)[number];

export function isBadgeId(id: string): id is BadgeId {
	return (BADGE_IDS as readonly string[]).includes(id);
}
