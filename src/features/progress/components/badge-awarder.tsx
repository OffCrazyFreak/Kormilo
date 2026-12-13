import useBadgeAwards from "@/features/progress/hooks/use-badge-awards";

/** Awards badges for every screen of the app; the app layout mounts it next to the account sync. */
export default function BadgeAwarder() {
	useBadgeAwards();

	return null;
}
