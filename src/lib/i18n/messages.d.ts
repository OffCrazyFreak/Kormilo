import type messages from "@/messages/hr";

declare module "use-intl" {
	interface AppConfig {
		Messages: typeof messages;
	}
}
