import { build, context } from "esbuild";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const command = process.argv[2];
if (!["dev", "build", "preview"].includes(command)) throw new Error("Use npm run dev, npm run build or npm run preview.");
const dev = command === "dev";
const out = resolve(root, dev ? ".dev" : "dist");
const index = resolve(out, "index.html");
const options = {
  absWorkingDir: root,
  entryPoints: { site: "src/main.jsx" },
  outdir: out,
  bundle: true,
  format: "iife",
  jsx: "automatic",
  target: ["chrome120", "firefox121", "safari17"],
  minify: !dev,
  sourcemap: dev,
  define: { "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production") },
  loader: { ".webp": "dataurl" },
  logLevel: "info"
};

if (command === "preview") {
  try { await readFile(index); }
  catch { console.error("No production build yet. Run npm run build first."); process.exit(1); }
  const server = await context({ absWorkingDir: root });
  const { port } = await server.serve({ servedir: out, host: "127.0.0.1", port: 4173 });
  console.log(`Preview: http://127.0.0.1:${port}`);
} else {
  await mkdir(out, { recursive: true });
  if (dev) {
    const syncHtml = { name: "sync-html", setup(b) {
      b.onLoad({ filter: /main\.jsx$/ }, async ({ path }) => {
        const html = await readFile(resolve(root, "index.html"), "utf8");
        const reload = '<script>new EventSource("/esbuild").addEventListener("change", () => location.reload())</script>';
        const contents = await readFile(path, "utf8");
        await writeFile(index, html.replace("</body>", `${reload}\n  </body>`));
        return { contents, loader: "jsx", watchFiles: [resolve(root, "index.html")], resolveDir: resolve(root, "src") };
      });
    } };
    const server = await context({ ...options, plugins: [syncHtml] });
    await server.watch();
    const { port } = await server.serve({ servedir: out, host: "127.0.0.1", port: 5173 });
    console.log(`Development: http://127.0.0.1:${port}`);
  } else {
    await build(options);
    await copyFile(resolve(root, "index.html"), index);
    console.log("Production build is ready in dist/.");
  }
}
