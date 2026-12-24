// 태그 이름과 설명. 여기 없는 태그는 태그 이름을 그대로 쓴다.
export const tagInfo: Record<string, { name: string; description: string }> = {
  project: { name: "Project", description: "개인 프로젝트" },
  swiftui: { name: "SwiftUI", description: "SwiftUI 기술 탐방" },
  ios: { name: "iOS", description: "iOS 개발 팁" },
  tdd: { name: "TDD", description: "테스트 주도 개발" },
  watchos: { name: "watchOS", description: "Apple Watch 개발" },
  rxswift: { name: "RxSwift", description: "RxSwift, MVVM" },
  ml: { name: "Machine Learning", description: "머신러닝, 딥러닝, 캐글, 파이썬" },
  cs: { name: "CS", description: "자료구조, OS, 알고리즘 등" },
  flutter: { name: "Flutter", description: "Flutter, Dart" },
};

export const tagLabel = (t: string) => tagInfo[t]?.name ?? t;
