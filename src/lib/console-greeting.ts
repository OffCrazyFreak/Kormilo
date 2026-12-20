const SOURCE_URL = "https://github.com/OffCrazyFreak/Kormilo";

/** A hello for whoever opens the browser console; the app is open source, so it says where the code lives. */
export default function greetConsole() {
	// biome-ignore lint/suspicious/noConsole: the greeting is the point of this function
	console.info(
		"%cKormilo%c\nKod je otvoren / The code is open: %s\nGreške i ideje / Bugs and ideas: contact@kormilo.eu",
		"font: 700 20px Georgia, serif; color: #e0ab45",
		"font: 13px system-ui, sans-serif",
		SOURCE_URL,
	);
}
