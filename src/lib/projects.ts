// 만든 것들. 상태는 사실만 쓴다(출시 전이면 출시라고 쓰지 않는다).
// accent는 제품마다 정한 포인트 색이다. light/dark 값은 globals.css의 --p-<id>-* 와 같다.
export type Project = {
  id: string;
  name: string;
  kind: string;
  status: string;
  blurb: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "drip",
    name: "드립커피",
    kind: "iOS · Android",
    status: "웹 프로토타입",
    blurb: "추출 레시피를 보면서 타이머를 따라 내리고, 맛 노트를 남깁니다.",
    links: [{ label: "체험해 보기", href: "https://drip-coffee-poc.web.app/" }],
  },
  {
    id: "diary",
    name: "다이어리",
    kind: "iOS · Android",
    status: "기획·디자인 중",
    blurb: "짧은 조각으로 하루를 남기는 일기 앱입니다.",
    links: [{ label: "디자인 목업 보기", href: "https://diary-mockup-121916.web.app/" }],
  },
];

// 아직 없는 것. 만들어지면 위 목록으로 옮긴다.
export const next = "WoW 애드온 · 데스크톱 도구 · 게임";
