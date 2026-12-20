// Fails the web build if anything that identifies the author is about to be uploaded.
import { execSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { homedir, userInfo } from "node:os";
import { basename, join } from "node:path";

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const git = (key) => {
  try {
    return execSync(`git config ${key}`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

// Whoever is building: their login name, home folder, and git name and email. Looked for in every file.
const names = [userInfo().username, basename(homedir()), git("user.name"), git("user.email")];
const PERSONAL = [
  /antmnguyen/i,
  ...[...new Set(names)].filter((n) => n.length > 2).map((n) => new RegExp(`\\b${escape(n)}\\b`, "i")),
];
// Looked for in our own files only: the Python runtime and the licence texts carry other people's addresses, links and example paths.
const OURS_ONLY = [/gmail/i, /github\.com/i, /users[\\/]/i];
const THIRD_PARTY = /^(pyodide[\\/]|licenses\.txt$)/;

export async function scrub(dir) {
  const found = [];
  for (const file of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue;
    const path = join(file.parentPath, file.name);
    const name = path.slice(dir.length + 1);
    const text = (await readFile(path)).toString("latin1");
    for (const pattern of THIRD_PARTY.test(name) ? PERSONAL : [...PERSONAL, ...OURS_ONLY]) {
      const at = text.search(pattern);
      if (at >= 0) found.push(`  ${name}: ${JSON.stringify(text.slice(Math.max(0, at - 30), at + 40))}`);
    }
  }
  if (found.length) throw new Error(`privacy scrub failed, do not upload ${dir}:\n${found.join("\n")}`);
  console.log(`privacy scrub: ${dir} is clean`);
}
