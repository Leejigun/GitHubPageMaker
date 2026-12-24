import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import type { Root, Element } from "hast";
import { visit } from "unist-util-visit";
import { slugOf } from "./slug.mjs";

const DIR = path.join(process.cwd(), "content/posts");

export type Post = {
  slug: string; // 파일명에서 날짜를 뗀 값. 지금 주소(/제목)와 같다
  title: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  cover: string | null;
  description: string;
  file: string;
};

// 주소는 title이 아니라 파일명에서 뽑는다(규칙은 slug.mjs).

// 머리말 date는 한국 시간으로 쓴 값이고 YAML이 UTC로 읽으므로 UTC 필드를 그대로 쓴다.
const dateOf = (v: unknown, file: string) =>
  v instanceof Date ? v.toISOString().slice(0, 10) : file.slice(0, 10);

// 'ios', [ios], TDD 처럼 섞여 있는 태그를 소문자 한 형태로 맞춘다.
const tagsOf = (v: unknown): string[] =>
  (Array.isArray(v) ? v : String(v ?? "").split(","))
    .map((t) => String(t).replace(/['"\[\]]/g, "").trim().toLowerCase())
    .filter(Boolean);

// assets/, ../assets/ 같은 상대 경로를 모두 /assets/ 로 통일한다.
export const normalizeAsset = (src: string) =>
  /^(https?:)?\/\//.test(src) || src.startsWith("data:")
    ? src
    : src.replace(/^(\.\.\/|\.\/|\/)*(?=assets\/)/, "/");

let cache: Post[] | null = null;

export function allPosts(): Post[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const plain = content.replace(/```[\s\S]*?```/g, " ").replace(/[#>*`!\[\]()_|-]/g, " ").replace(/\s+/g, " ").trim();
      return {
        slug: slugOf(file),
        title: String(data.title ?? slugOf(file)),
        date: dateOf(data.date, file),
        tags: tagsOf(data.tags),
        cover: data.cover ? normalizeAsset(String(data.cover)) : null,
        description: String(data.description ?? "").trim() || plain.slice(0, 120),
        file,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return cache;
}

export const allTags = () => [...new Set(allPosts().flatMap((p) => p.tags))].sort();

const fixImages = () => (tree: Root) => {
  visit(tree, "element", (node: Element) => {
    if (node.tagName === "img" && typeof node.properties?.src === "string") {
      node.properties.src = normalizeAsset(node.properties.src);
      node.properties.loading = "lazy";
    }
  });
};

export async function renderBody(post: Post): Promise<string> {
  const { content: raw } = matter(fs.readFileSync(path.join(DIR, post.file), "utf8"));
  // kramdown은 이미지 경로에 공백이 있어도 받지만 표준 Markdown은 받지 않는다. <...> 로 감싸 이미지로 인식시킨다.
  const content = raw.replace(/(!\[[^\]]*\]\()([^)<>"\n]*\s[^)<>"\n]*)(\))/g, "$1<$2>$3");
  const out = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(fixImages)
    .use(rehypeShiki, {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false, // 색은 CSS 변수로 받아 테마에 맞춘다
      fallbackLanguage: "text", // 모르는 언어와 언어 없는 코드 블록
    })
    .use(rehypeStringify)
    .process(content);
  return String(out);
}
