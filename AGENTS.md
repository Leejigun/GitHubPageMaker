# AGENTS.md

개인 브랜딩 사이트(https://leejigun.github.io) 소스 저장소다. 만든 것(앱·도구·게임)을 소개하고 글을 둔다. Next.js 정적 내보내기로 `out/`을 만들고, 그 결과가 `Leejigun/Leejigun.github.io`로 배포된다.

## 완료

`scripts/check.sh`가 통과해야 끝이다. 실행하지 않았으면 끝났다고 말하지 않는다. 사전 조건은 `npm ci`다.

## 지도

| 경로 | 소유 |
| --- | --- |
| `content/posts/` | 글. 파일명은 `작성날짜-제목.md`. 주소는 파일명에서 날짜를 뗀 값이다 |
| `public/assets/images/` | 글 이미지. 글에는 `assets/images/...` 로 적는다 |
| `src/lib/site.ts` | 브랜드명, 설명, 분석·댓글 설정, 내비. 브랜드명의 원본 |
| `src/lib/projects.ts` | 만든 것 목록과 상태. 출시 전이면 출시라고 쓰지 않는다 |
| `src/lib/slug.mjs` | 글 주소 규칙. 예전 Jekyll 주소와 같아야 한다 |
| `src/app/globals.css` | 디자인 토큰(색·간격)과 전체 스타일 |
| `scripts/postbuild.mjs` | `out/` 을 라이브 주소 구조에 맞춘다. 피드·사이트맵·이동 페이지 생성 |
| `scripts/live-urls.txt` | 예전 사이트의 경로 목록. 모두 `out/`에 있어야 한다 |
| `scripts/check.sh` | 이 저장소의 완료 검사 |
| `script.py` | 노션 내보내기(`origin/`)를 `content/posts/`와 `public/assets/images/`로 변환 |
| `.github/workflows/ci.yml` | PR은 `check`만, `master` 푸시는 `check` 후 배포 |

## 디자인 규칙

- 중립색은 드립커피·다이어리와 같은 따뜻한 종이색이다. 브랜드 포인트는 오렌지, 제품 포인트는 제품마다 정한 색이다.
- 작은 글자와 링크는 `--brand-text`를 쓴다. `--brand`는 큰 제목과 도형에만 쓴다(대비 3.5:1).
- 밝은 테마와 어두운 테마를 모두 지원한다. 색은 CSS 변수로만 쓰고 컴포넌트에 색 값을 적지 않는다.
- 페이지 이동은 `<Link>`가 아니라 일반 `<a>`다. 분석·댓글이 매번 새로 초기화되고, 정적 파일만으로 동작한다.

## 글 규칙

머리말은 `title`, `date`, `tags`, `cover`, `description`이다. `tags`는 소문자 하나로 쓴다. 제목에 `**` 같은 마크다운 문법을 넣지 않는다. 코드 블록에는 언어를 적는다. 이미지 경로에 공백이 있어도 된다.

## 항상

- 글 주소는 바꾸지 않는다. 바꾸면 외부 링크와 검색 노출이 끊긴다. 예전 경로가 빠지면 `check.sh`가 막는다.
- `master`는 보호돼 있다. 브랜치에서 PR로만 바꾸고, 머지하면 자동 배포되니 머지 전에 `check`가 통과했는지 본다.
- 배포 저장소를 손으로 고치지 않는다. 다음 배포가 덮어쓴다.
- 실명과 연차는 사이트와 이 저장소 문서에 쓰지 않는다. `check.sh`가 결과물을 검사한다.
- 요청한 범위만 고친다. 사용자에게 보이는 설명은 한국어로 쓴다.
