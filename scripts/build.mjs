import path from "node:path";
import { build } from "esbuild";
import { fileURLToPath, pathToFileURL } from "node:url";
import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";

import { layouts } from "../src/layouts/index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");

export const buildSite = async (out = path.join(root, "dist")) => {
  await rm(out, { recursive: true, force: true });
  await mkdir(path.join(out, "assets"), { recursive: true });

  const files = (await readdir(path.join(src, "pages"))).filter((name) => name.endsWith(".mjs"));

  const pages = await Promise.all(
    files.map(async (file) => {
      const { default: page } = await import(pathToFileURL(path.join(src, "pages", file)));
      const name = file.replace(".mjs", "");
      const markup = layouts[page.layout ?? "app"]({ ...page, name });

      await writeFile(path.join(out, `${name}.html`), `${markup.trim()}\n`);
      return name;
    }),
  );

  await Promise.all([
    cp(path.join(src, "images"), path.join(out, "images"), { recursive: true }),
    build({
      entryPoints: {
        theme: path.join(src, "styles/theme.css"),
        app: path.join(src, "scripts/app.mjs"),
      },
      outdir: path.join(out, "assets"),
      bundle: true,
      minify: true,
      format: "iife",
      target: ["chrome111", "firefox121", "safari16.4"],
      logLevel: "warning",
    }),
  ]);

  return pages;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pages = await buildSite();
  console.log(`Built ${pages.length} pages in dist/`);
}
