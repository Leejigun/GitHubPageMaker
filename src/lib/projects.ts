// 만든 것들. 상태는 사실만 쓴다(출시 전이면 출시라고 쓰지 않는다).
// accent는 제품마다 정한 포인트 색이다. light/dark 값은 globals.css의 --p-<id>-* 와 같다.
export type Project = {
  id: string;
  name: string;
  kind: string;
  status: string;
  blurb: string;
  points: string[]; // 소개 페이지의 특징. 지금 있는 것만 적는다
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "drip",
    name: "드립커피",
    kind: "iOS · Android",
    status: "웹 프로토타입",
    blurb: "추출 레시피를 보면서 타이머를 따라 내리고, 맛 노트를 남깁니다.",
    points: ["레시피 목록과 상세: 기구, 음료, 배전도, 원두량, 물 온도, 추출수, 분쇄도", "추출 타임라인과 총 추출 시간", "추출 타이머와 추출 이력", "레시피 만들기·편집·삭제"],
    links: [{ label: "체험해 보기", href: "https://drip-coffee-poc.web.app/" }],
  },
  {
    id: "diary",
    name: "다이어리",
    kind: "iOS · Android",
    status: "기획·디자인 중",
    blurb: "짧은 조각으로 하루를 남기는 일기 앱입니다.",
    points: ["앱이 먼저 묻고, 5초 안에 한 줄이나 기분만 남깁니다", "점수도 평가도 없습니다", "일기는 기기에 저장되고, 계정도 서버도 없습니다(설계 방향)"],
    links: [{ label: "디자인 목업 보기", href: "https://diary-mockup-121916.web.app/" }],
  },
];

// 아직 없는 것. 만들어지면 위 목록으로 옮긴다.
export const next = "WoW 애드온 · 데스크톱 도구 · 게임";
