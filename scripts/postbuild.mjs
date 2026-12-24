// next build 뒤에 out/ 을 지금 라이브 주소 구조에 맞춘다.
//  - 글은 제목.html (Next가 그대로 만든다). 글이 아닌 페이지는 X/index.html 로 옮긴다.
//  - 링크는 모두 일반 <a> 라서 Next의 RSC 조각(.txt, __next.*)은 쓰지 않는다. 지우지 않으면
//    제목.html 옆에 index.html 없는 제목/ 폴더가 남아 GitHub Pages가 주소를 못 찾을 수 있다.
//  - 옛 페이지네이션(/page2/ 등)과 /search.html 은 글 목록으로 보내는 이동 페이지를 만든다.
//  - feed.xml, atom.xml, sitemap.xml, robots.txt, .nojekyll 을 쓴다.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { slugOf } from "../src/lib/slug.mjs";

const OUT = "out";
const URL_BASE = "https://leejigun.github.io";
const BRAND = "Small Batch"; // src/lib/site.ts 의 brand 와 같은 값
const PAGES = ["about", "projects", "writing"];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? [p, ...walk(p)] : [p];
  });

// 1) RSC 조각 제거 (_next/ 는 건드리지 않는다)
for (const p of walk(OUT).sort((a, b) => b.length - a.length)) {
  if (p.startsWith(path.join(OUT, "_next"))) continue;
  const base = path.basename(p);
  if (fs.statSync(p).isDirectory()) {
    if (base.startsWith("__next")) fs.rmSync(p, { recursive: true, force: true });
  } else if (base.endsWith(".txt") || base.startsWith("__next")) {
    fs.rmSync(p, { force: true });
  }
}
// 글 폴더(제목/)는 비어 있으니 지운다. tag/ 와 _next/ 와 assets/ 는 둔다.
for (const e of fs.readdirSync(OUT, { withFileTypes: true })) {
  if (!e.isDirectory() || ["_next", "assets", "tag"].includes(e.name)) continue;
  const dir = path.join(OUT, e.name);
  if (!walk(dir).some((p) => fs.statSync(p).isFile())) fs.rmSync(dir, { recursive: true, force: true });
}

// 2) 글이 아닌 페이지를 X/index.html 로
const toIndex = (htmlPath) => {
  const dir = htmlPath.replace(/\.html$/, "");
  fs.mkdirSync(dir, { recursive: true });
  fs.renameSync(htmlPath, path.join(dir, "index.html"));
};
for (const n of PAGES) toIndex(path.join(OUT, `${n}.html`));
for (const f of fs.readdirSync(path.join(OUT, "projects"))) if (f.endsWith(".html") && f !== "index.html") toIndex(path.join(OUT, "projects", f));
for (const f of fs.readdirSync(path.join(OUT, "tag"))) if (f.endsWith(".html")) toIndex(path.join(OUT, "tag", f));
fs.rmSync(path.join(OUT, "_not-found.html"), { force: true });

// 3) 이동 페이지: 라이브에는 있었지만 새 사이트에는 없는 주소
const redirect = (to, file) => {
  const abs = path.join(OUT, file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(
    abs,
    `<!doctype html><html lang="ko"><meta charset="utf-8"><title>이동 중</title>` +
      `<link rel="canonical" href="${URL_BASE}${to}"><meta http-equiv="refresh" content="0; url=${to}">` +
      `<meta name="robots" content="noindex"><p><a href="${to}">${to}</a> 로 이동합니다.</p></html>`,
  );
};
for (const line of fs.readFileSync("scripts/live-urls.txt", "utf8").split("\n").filter(Boolean)) {
  if (fs.existsSync(path.join(OUT, line))) continue;
  const m = line.match(/^(.*?)page\d+\/index\.html$/);
  if (m) redirect(m[1] ? `/${m[1]}` : "/writing/", line);
  else if (line === "search.html") redirect("/writing/", line);
}

// 4) 피드와 사이트맵
const dir = "content/posts";
const posts = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".md"))
  .map((file) => {
    const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
    const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : file.slice(0, 10);
    return { slug: slugOf(file), title: String(data.title ?? file), date, desc: String(data.description ?? "") };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const link = (slug) => `${URL_BASE}/${encodeURI(slug)}`;
const atom =
  `<?xml version="1.0" encoding="utf-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom">\n` +
  `<title>${esc(BRAND)}</title><link href="${URL_BASE}/feed.xml" rel="self"/><link href="${URL_BASE}/"/>` +
  `<id>${URL_BASE}/</id><updated>${posts[0].date}T00:00:00+09:00</updated>\n` +
  posts
    .map(
      (p) =>
        `<entry><title>${esc(p.title)}</title><link href="${link(p.slug)}"/><id>${link(p.slug)}</id>` +
        `<updated>${p.date}T00:00:00+09:00</updated><summary>${esc(p.desc)}</summary></entry>`,
    )
    .join("\n") +
  `\n</feed>\n`;
fs.writeFileSync(path.join(OUT, "feed.xml"), atom);
fs.writeFileSync(path.join(OUT, "atom.xml"), atom);

const urls = [
  ["/", posts[0].date],
  ["/projects/", posts[0].date],
  ["/writing/", posts[0].date],
  ["/about/", posts[0].date],
  ...fs.readdirSync(path.join(OUT, "projects"), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => [`/projects/${e.name}/`, posts[0].date]),
  ...fs.readdirSync(path.join(OUT, "tag"), { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(OUT, "tag", e.name, "index.html")) && !/^page/.test(e.name)).map((e) => [`/tag/${e.name}/`, posts[0].date]),
  ...posts.map((p) => [`/${encodeURI(p.slug)}`, p.date]),
];
fs.writeFileSync(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(([u, d]) => `<url><loc>${URL_BASE}${u}</loc><lastmod>${d}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`,
);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${URL_BASE}/sitemap.xml\n`);

// 5) _next/ 폴더를 GitHub Pages가 Jekyll로 지우지 않게
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`postbuild ok: 글 ${posts.length}개`);
