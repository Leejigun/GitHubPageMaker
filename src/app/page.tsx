import { site } from "@/lib/site";
import { projects, next } from "@/lib/projects";
import { allPosts } from "@/lib/posts";

export default function Home() {
  const latest = allPosts().slice(0, 5);
  return (
    <>
      <section className="hero wrap">
        <div className="eyebrow">{site.tagline}</div>
        <h1>작지만 끝까지<br /><em>만든 것들.</em></h1>
        <p>{site.description}</p>
        <div className="cta"><a href="/projects/">만든 것 보기 ›</a><a href="/writing/">글 읽기 ›</a></div>
      </section>

      <section className="wrap" aria-label="프로젝트">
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

      <section className="wrap section reveal">
        <p className="kicker">WRITING</p>
        <h2>만들며 배운 것.</h2>
        <ul className="list">
          {latest.map((p) => (
            <li key={p.slug}><a href={`/${encodeURI(p.slug)}`}><span>{p.title}</span><time>{p.date.slice(0, 4)}</time></a></li>
          ))}
        </ul>
        <a className="more" href="/writing/">모든 글 보기 ›</a>
      </section>
    </>
  );
}
