"use client";
import { useState } from "react";
import { site } from "@/lib/site";

// 눌렀을 때만 Disqus를 불러온다(광고·추적 스크립트가 기본으로 로드되지 않게).
// identifier를 따로 주지 않으면 페이지 주소를 쓰므로 예전 댓글 스레드가 그대로 이어진다.
export default function DisqusButton() {
  const [on, setOn] = useState(false);
  const load = () => {
    setOn(true);
    const s = document.createElement("script");
    s.src = `https://${site.disqusShortname}.disqus.com/embed.js`;
    s.setAttribute("data-timestamp", String(Date.now()));
    document.body.appendChild(s);
  };
  return (
    <div className="comments">
      {!on && <button className="btn" onClick={load} type="button">댓글 보기</button>}
      <div id="disqus_thread" />
    </div>
  );
}
