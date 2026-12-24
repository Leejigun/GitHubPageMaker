import type { Metadata } from "next";
import { allPosts } from "@/lib/posts";
import WritingList from "@/components/WritingList";

export const metadata: Metadata = { title: "글", description: "만들며 배운 것들을 기록합니다.", alternates: { canonical: "/writing/" } };

export default function Writing() {
  const posts = allPosts().map(({ slug, title, date, tags }) => ({ slug, title, date, tags }));
  return (
    <>
      <section className="wrap page-head"><h1>글</h1><p>만들며 배운 것들. 총 {posts.length}편.</p></section>
      <div className="wrap"><WritingList posts={posts} /></div>
    </>
  );
}
