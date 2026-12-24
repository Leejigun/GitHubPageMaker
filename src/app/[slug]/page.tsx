import type { Metadata } from "next";
import { allPosts, renderBody } from "@/lib/posts";
import { tagLabel } from "@/lib/tags";
import DisqusButton from "@/components/DisqusButton";

export const dynamicParams = false;
export const generateStaticParams = () => allPosts().map((p) => ({ slug: p.slug }));

type P = { params: Promise<{ slug: string }> };
const find = async (params: P["params"]) => {
  const { slug } = await params;
  const s = decodeURIComponent(slug).normalize("NFC");
  return allPosts().find((p) => p.slug === s)!;
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await find(params);
  const url = `/${encodeURI(p.slug)}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: p.title, description: p.description, url, publishedTime: p.date, images: p.cover ? [p.cover] : undefined },
  };
}

export default async function PostPage({ params }: P) {
  const p = await find(params);
  const html = await renderBody(p);
  return (
    <article className="read">
      <div className="post-head">
        <div className="meta">
          <time dateTime={p.date}>{p.date.replaceAll("-", ".")}</time>
          {p.tags.map((t) => <a key={t} className="chip" href={`/tag/${t}/`}>{tagLabel(t)}</a>)}
        </div>
        <h1>{p.title}</h1>
      </div>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      <DisqusButton />
    </article>
  );
}
