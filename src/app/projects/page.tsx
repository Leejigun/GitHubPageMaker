import type { Metadata } from "next";
import { projects, next } from "@/lib/projects";

export const metadata: Metadata = { title: "프로젝트", description: "혼자 만들고 있는 앱과 도구들." };

export default function Projects() {
  return (
    <>
      <section className="wrap page-head">
        <h1>만든 것들.</h1>
        <p>지금 만들고 있는 것과 다음에 나올 것들입니다.</p>
      </section>
      <section className="wrap">
        <div className="tiles">
          {projects.map((p) => (
            <article key={p.id} className={`tile reveal ${p.id}`}>
              <div className="tag">{p.status} · {p.kind}</div>
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
              <div className="acts">{p.links.map((l) => <a key={l.href} href={l.href}>{l.label} ›</a>)}</div>
              <div className="art"><img src={`/assets/products/${p.id}.png`} alt={`${p.name} 화면`} width={390} height={844} loading="lazy" /></div>
            </article>
          ))}
        </div>
        <div className="next reveal">
          <div className="eyebrow">NEXT</div>
          <h3>{next}</h3>
          <p>다음에 나올 것들. 만들어지는 대로 여기에 추가됩니다.</p>
        </div>
      </section>
    </>
  );
}
