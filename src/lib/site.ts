// 사이트 전체에서 쓰는 값. 브랜드명은 여기 한 곳만 바꾸면 된다.
export const site = {
  brand: "Small Batch",
  url: "https://leejigun.github.io",
  tagline: "혼자 만들고, 직접 출시합니다.",
  description: "앱, 도구, 게임. 쓰는 사람이 있는 것만 만듭니다.",
  github: "https://github.com/Leejigun",
  gaId: "G-49WJ9K8VE2", // 운영 빌드에서만 넣는다
  disqusShortname: "jglee", // 기존 댓글 스레드를 이어 쓰려면 바꾸지 않는다
} as const;

export const nav = [
  { href: "/projects/", label: "프로젝트" },
  { href: "/writing/", label: "글" },
  { href: "/about/", label: "소개" },
] as const;
