import { CONTACT_EMAIL } from "@/lib/contact";
import { SITE_NAME, SOURCE_URL } from "@/lib/product/identity";

/** A hello for whoever opens the browser console; the app is open source, so it says where the code lives. */
export default function greetConsole() {
	console.info(
		`%c${SITE_NAME}%c\nKod je otvoren / The code is open: %s\nGreške i ideje / Bugs and ideas: %s`,
		"font: 700 20px Georgia, serif; color: #e0ab45",
		"font: 13px system-ui, sans-serif",
		SOURCE_URL,
		CONTACT_EMAIL,
	);
}
