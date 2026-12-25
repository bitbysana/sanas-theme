import path from "node:path";
import { watch } from "node:fs";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { readFile } from "node:fs/promises";
import { execFile } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const port = Number(process.env.PORT ?? 4173);

const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".html": "text/html; charset=utf-8",
};

const rebuild = () =>
  execFile(process.execPath, [path.join(root, "scripts/build.mjs")], (error, stdout, stderr) =>
    console.log((error ? stderr : stdout).trim()),
  );

let timer;
watch(path.join(root, "src"), { recursive: true }, () => {
  clearTimeout(timer);
  timer = setTimeout(rebuild, 120);
});

rebuild();

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  const file = path.join(dist, pathname === "/" ? "index.html" : decodeURIComponent(pathname));

  try {
    if (!file.startsWith(dist + path.sep)) throw new Error("Outside the site");
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    const body = await readFile(path.join(dist, "404.html")).catch(() => "Not found");
    response.writeHead(404, { "Content-Type": types[".html"] });
    response.end(body);
  }
}).listen(port, "127.0.0.1", () => console.log(`Open http://localhost:${port}`));
