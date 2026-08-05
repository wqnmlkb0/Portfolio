import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");
const index = readFileSync(join(dist, "index.html"), "utf8");
const cssHref = index.match(/href="(\.\/assets\/[^"]+\.css)"/)?.[1];
const jsSrc = index.match(/src="(\.\/assets\/[^"]+\.js)"/)?.[1];

if (!cssHref || !jsSrc) {
  throw new Error("Unable to locate built CSS/JS assets.");
}

function localizePublicPaths(content) {
  return content
    .replaceAll("../assets/", "./dist/assets/")
    .replaceAll('"/assets/', '"./dist/assets/')
    .replaceAll("'/assets/", "'./dist/assets/")
    .replaceAll("url(/assets/", "url(./dist/assets/")
    .replaceAll("/portfolio/", "./dist/portfolio/");
}

function localizeChunkImports(content) {
  return content
    .replace(/from"\.\/([^"]+\.js)"/g, 'from"./dist/assets/$1"')
    .replace(/import\("\.\/([^"]+\.js)"\)/g, 'import("./dist/assets/$1")');
}

const css = localizePublicPaths(readFileSync(join(dist, cssHref), "utf8"));
const js = localizeChunkImports(localizePublicPaths(readFileSync(join(dist, jsSrc), "utf8")));

const html = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="常君龙 AI主视觉 / 3D动画师个人作品集官网"
    />
    <title>常君龙 | AI Visual & 3D Motion Portfolio</title>
    <style>${css}</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module">${js}</script>
  </body>
</html>
`;

writeFileSync(join(root, "作品集-直接打开.html"), html, "utf8");
writeFileSync(join(root, "portfolio-standalone.html"), html, "utf8");
