import type { Metadata } from "next";
import { allPosts, allTags } from "@/lib/posts";
import { tagInfo, tagLabel } from "@/lib/tags";

export const dynamicParams = false;
export const generateStaticParams = () => allTags().map((tag) => ({ tag }));

type P = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { tag } = await params;
  return { title: `${tagLabel(tag)} 글`, description: tagInfo[tag]?.description, alternates: { canonical: `/tag/${tag}/` } };
}

export default async function Tag({ params }: P) {
  const { tag } = await params;
  const posts = allPosts().filter((p) => p.tags.includes(tag));
  return (
    <>
      <section className="wrap page-head">
        <h1>{tagLabel(tag)}</h1>
        <p>{tagInfo[tag]?.description ?? ""} {posts.length}편.</p>
      </section>
      <div className="wrap">
        <ul className="list">
          {posts.map((p) => (
            <li key={p.slug}><a href={`/${encodeURI(p.slug)}`}><span>{p.title}</span><time>{p.date.replaceAll("-", ".")}</time></a></li>
          ))}
        </ul>
        <a className="more" href="/writing/">모든 글 보기 ›</a>
      </div>
    </>
  );
}
