import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "소개", description: site.description, alternates: { canonical: "/about/" } };

export default function About() {
  return (
    <div className="read">
      <div className="post-head"><h1>소개</h1></div>
      <div className="prose">
        <p>앱, 도구, 게임을 혼자 만들고 직접 출시합니다. 쓰는 사람이 있는 것만 만들려고 합니다.</p>
        <p>오래 다룬 건 iOS이고, 지금은 모바일과 웹을 넘나들며 만들고 있습니다. 만든 과정에서 배운 것은 글로 남깁니다.</p>
        <p><a href="/projects/">만든 것 보기</a> · <a href={site.github}>GitHub</a></p>
      </div>
    </div>
  );
}
