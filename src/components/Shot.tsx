import type { Shot as ShotData } from "@/lib/projects";

// 앱 화면 한 장. themed면 밝은/어두운 두 장을 두고 CSS가 현재 테마의 것만 보인다.
export function Shot({ shot }: { shot: ShotData }) {
  const size = { width: 390, height: 844, loading: "lazy" as const };
  if (!shot.themed) return <img src={shot.src} alt={shot.alt} {...size} />;
  return (
    <>
      <img className="for-light" src={`${shot.src}-light.webp`} alt={shot.alt} {...size} />
      <img className="for-dark" src={`${shot.src}-dark.webp`} alt="" aria-hidden="true" {...size} />
    </>
  );
}
