"use client";
import { useMemo, useState } from "react";

type Item = { slug: string; title: string; date: string; tags: string[] };

export default function WritingList({ posts }: { posts: Item[] }) {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const f = q.trim().toLowerCase();
    const hit = f ? posts.filter((p) => (p.title + " " + p.tags.join(" ")).toLowerCase().includes(f)) : posts;
    const m = new Map<string, Item[]>();
    hit.forEach((p) => m.set(p.date.slice(0, 4), [...(m.get(p.date.slice(0, 4)) ?? []), p]));
    return [...m.entries()];
  }, [q, posts]);
  return (
    <div>
      <label className="sr" htmlFor="q" style={{ position: "absolute", left: -9999 }}>글 검색</label>
      <input id="q" className="search" type="search" placeholder="글 검색" value={q} onChange={(e) => setQ(e.target.value)} />
      {groups.length === 0 && <p style={{ color: "var(--fg-2)" }}>찾는 글이 없어요.</p>}
      {groups.map(([year, items]) => (
        <section key={year}>
          <h2 className="year">{year}</h2>
          <ul className="list">
            {items.map((p) => (
              <li key={p.slug}>
                <a href={`/${encodeURI(p.slug)}`}><span>{p.title}</span><time>{p.date.slice(5).replace("-", ".")}</time></a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
