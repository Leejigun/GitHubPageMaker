import type { Metadata } from "next";
import { Shot } from "@/components/Shot";
import { projects } from "@/lib/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id)!;
  return { title: p.name, description: `${p.headline} ${p.blurb}`, alternates: { canonical: `/projects/${id}/` } };
}

export default async function Project({ params }: P) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id)!;
  const main = p.links[0];
  return (
    <div className={p.id}>
      <section className="wrap pj-hero">
        <div>
          <div className="eyebrow pj-tag">{p.name} · {p.status} · {p.kind}</div>
          <h1>{p.headline}</h1>
          <p className="pj-lead">{p.blurb}</p>
          <div className="pj-cta">
            <a className="btn-accent" href={main.href}>{main.label} ↗</a>
            <a href="#features">기능 둘러보기 ›</a>
          </div>
          {main.note && <p className="pj-note">{main.note}</p>}
        </div>
        <div className="phone"><Shot shot={p.hero} /></div>
      </section>

      <section className="wrap pj-sec">
        <p className="kicker">WHY</p>
        <h2>왜 만드나</h2>
        {p.why.map((t) => <p className="pj-text" key={t}>{t}</p>)}
      </section>

      <section className="wrap pj-sec" id="features">
        <p className="kicker">FEATURES</p>
        <h2>이런 걸 합니다</h2>
        <div className="feats">
          {p.features.map((f, i) => (
            <article className={`feat reveal${i % 2 ? " flip" : ""}`} key={f.title}>
              <div className="phone"><Shot shot={f.shot} /></div>
              <div className="feat-text">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
                {f.points && <ul className="points">{f.points.map((t) => <li key={t}>{t}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap pj-sec">
        <div className="card-box reveal">
          <p className="kicker">BEHIND THE BUILD</p>
          <h2>{p.built.title}</h2>
          <p className="pj-text">{p.built.body}</p>
          <ul className="points">{p.built.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="wrap pj-sec">
        <p className="kicker">STATUS</p>
        <h2>지금 어디까지 왔나</h2>
        <ol className="road">
          {p.roadmap.map((s) => (
            <li key={s.when}><b>{s.when}</b><span>{s.text}</span></li>
          ))}
        </ol>
      </section>

      <section className="wrap pj-sec pj-end">
        <div className="card-box center reveal">
          <h2>{p.name}, 직접 써 보세요.</h2>
          <div className="pj-cta"><a className="btn-accent" href={main.href}>{main.label} ↗</a><a href="/projects/">‹ 모든 프로젝트</a></div>
        </div>
      </section>
    </div>
  );
}
