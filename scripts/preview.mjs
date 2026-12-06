// pnpm preview: the production build on the port sign-in expects, with the local database unless DB_MODE says otherwise.
import { spawnSync } from "node:child_process";

const result = spawnSync(
	"vite",
	["preview", "--port", "3000", "--strictPort", ...process.argv.slice(2)],
	{
		stdio: "inherit",
		shell: process.platform === "win32",
		env: { ...process.env, DB_MODE: process.env.DB_MODE || "local" },
	},
);

process.exit(result.status ?? 1);
