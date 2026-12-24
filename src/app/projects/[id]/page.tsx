import type { Metadata } from "next";
import { projects } from "@/lib/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id)!;
  return { title: p.name, description: p.blurb, alternates: { canonical: `/projects/${id}/` } };
}

export default async function Project({ params }: P) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id)!;
  return (
    <div className={p.id}>
      <section className="wrap page-head">
        <div className="eyebrow proj-tag">{p.status} · {p.kind}</div>
        <h1>{p.name}</h1>
        <p>{p.blurb}</p>
      </section>
      <section className="wrap proj-body">
        <div className="art proj-art"><img src={`/assets/products/${p.id}.png`} alt={`${p.name} 화면`} width={390} height={844} /></div>
        <div>
          <h2>지금 있는 것</h2>
          <ul className="points">{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>링크</h2>
          <ul className="list">
            {p.links.map((l) => <li key={l.href}><a href={l.href}><span>{l.label}</span><time>↗</time></a></li>)}
          </ul>
          <a className="more" href="/projects/">‹ 모든 프로젝트</a>
        </div>
      </section>
    </div>
  );
}
