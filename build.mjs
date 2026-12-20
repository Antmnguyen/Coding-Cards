import { build } from "esbuild";
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { scrub } from "./scripts/scrub.mjs";

// `node build.mjs` builds the desktop app into dist/; `node build.mjs web` builds the website into dist-web/.
const target = process.argv[2] ?? "desktop";
if (target !== "desktop" && target !== "web") throw new Error(`unknown build target "${target}"`);
const web = target === "web";

// Vercel Web Analytics on the website. The script comes from the site's own address, so the policy below
// already allows it. It only exists on Vercel, and only once Analytics is enabled for the project there.
const VERCEL_ANALYTICS = true;

// GoatCounter on the website, for a count of unique visitors. Put the site code here to turn it on:
// the first part of the address GoatCounter gives you, so "mycards" for mycards.goatcounter.com. Empty is off.
const GOATCOUNTER = "";
const GOATCOUNTER_SCRIPT = "https://gc.zgo.at";

const common = { bundle: true, minify: true, logLevel: "info" };
const node = { ...common, platform: "node", format: "cjs", external: ["electron"] };

// The parts of the pyodide package needed at runtime.
const PYODIDE_FILES = ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"];

// Their licences ask for the licence text to travel with the code and fonts.
const LICENSED = ["react", "react-dom", "scheduler", "zustand", "@fontsource/jetbrains-mono"];
const PYTHON_NOTICE = `pyodide

The files in pyodide/ are unmodified copies of Pyodide, under the Mozilla Public License 2.0
(https://www.mozilla.org/MPL/2.0/). Source code: https://pyodide.org
They include CPython, under the Python Software Foundation License (https://docs.python.org/3/license.html).
`;

const out = web ? "dist-web" : "dist/renderer";

// dist-web/.vercel says which Vercel project the folder belongs to, so it is kept between builds.
const root = web ? "dist-web" : "dist";
await mkdir(root, { recursive: true });
for (const name of await readdir(root)) {
  if (name !== ".vercel") await rm(`${root}/${name}`, { recursive: true, force: true });
}

await Promise.all([
  ...(web
    ? []
    : [
        build({ ...node, entryPoints: ["src/main/main.ts"], outfile: "dist/main.js" }),
        build({ ...node, entryPoints: ["src/main/preload.ts"], outfile: "dist/preload.js" }),
      ]),
  build({
    ...common,
    entryPoints: ["src/renderer/index.tsx"],
    outdir: out,
    platform: "browser",
    format: "iife",
    jsx: "automatic",
    loader: { ".woff2": "file", ".woff": "file" },
    assetNames: "fonts/[name]",
    define: { "process.env.NODE_ENV": '"production"' },
  }),
  build({
    ...common,
    entryPoints: ["src/runner/pyWorker.ts"],
    outfile: `${out}/pyWorker.js`,
    platform: "browser",
    format: "esm",
  }),
]);

await mkdir(`${out}/pyodide`, { recursive: true });
await Promise.all([
  copyFile("src/renderer/index.html", `${out}/index.html`),
  copyFile("src/renderer/favicon.svg", `${out}/favicon.svg`),
  ...PYODIDE_FILES.map((f) => copyFile(`node_modules/pyodide/${f}`, `${out}/pyodide/${f}`)),
]);

if (web) {
  if (!/^[a-z0-9-]*$/.test(GOATCOUNTER)) throw new Error("GOATCOUNTER is the site code only: lowercase letters, digits and hyphens");
  const goat = GOATCOUNTER && `https://${GOATCOUNTER}.goatcounter.com`;
  // The policy in index.html, plus GoatCounter's hosts when it is on.
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'wasm-unsafe-eval'${goat && ` ${GOATCOUNTER_SCRIPT}`}`,
    "style-src 'self'",
    "font-src 'self'",
    // GoatCounter reports a visit with a beacon, or with an image where beacons are not available.
    ...(goat ? [`connect-src 'self' ${goat}`, `img-src 'self' ${goat}`] : []),
  ].join("; ");

  // A page obeys both its meta tag and its headers, so the tag has to carry the same policy.
  const html = await readFile(`${out}/index.html`, "utf8");
  const tag = /(http-equiv="Content-Security-Policy"\s+content=")[^"]*(")/;
  if (!tag.test(html)) throw new Error("index.html has no Content-Security-Policy meta tag to rewrite");
  const counters = [
    ...(VERCEL_ANALYTICS ? ['<script defer src="/_vercel/insights/script.js"></script>'] : []),
    ...(goat ? [`<script data-goatcounter="${goat}/count" async src="${GOATCOUNTER_SCRIPT}/count.js"></script>`] : []),
  ].map((script) => `    ${script}\n`);
  await writeFile(`${out}/index.html`, html.replace(tag, `$1${policy}$2`).replace("  </body>", `${counters.join("")}  </body>`));

  // vercel.json is read by Vercel. frame-ancestors only works as a header.
  const headers = {
    "Content-Security-Policy": `${policy}; frame-ancestors 'none'`,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  };
  const config = {
    framework: null,
    headers: [{ source: "/(.*)", headers: Object.entries(headers).map(([key, value]) => ({ key, value })) }],
  };
  await writeFile(`${out}/vercel.json`, JSON.stringify(config, null, 2));

  const licences = await Promise.all(
    LICENSED.map(async (name) => `${name}\n\n${await readFile(`node_modules/${name}/LICENSE`, "utf8")}`),
  );
  await writeFile(`${out}/licenses.txt`, [...licences, PYTHON_NOTICE].join(`\n${"-".repeat(80)}\n\n`));

  await scrub(out);
}
