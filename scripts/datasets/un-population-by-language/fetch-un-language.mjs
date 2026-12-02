import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const cwd = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const result = spawnSync(process.env.PYTHON || "python3", [resolve(cwd, "download.py"), ...args], { cwd, stdio: "inherit" });
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
