# 개인 브랜딩 사이트

Next.js 정적 내보내기로 만든다. 결과물(`out/`)이 `Leejigun/Leejigun.github.io`로 올라가 https://leejigun.github.io 에 반영된다.

## 개발

```bash
npm ci
npm run dev        # http://localhost:3000
scripts/check.sh   # 운영 빌드와 검사
```

Node는 `.nvmrc`를 따른다.

## 글쓰기

1. 노션에서 마크다운으로 내보내고, 글 폴더(마크다운과 이미지)를 `origin/` 아래에 넣는다.
2. `python3 script.py` 를 실행한다. `content/posts/`에 글이, `public/assets/images/`에 이미지가 생긴다. `origin/`의 원본은 옮겨지지 않으니 처리 뒤 직접 비운다.
3. `npm run dev` 로 확인하고 `scripts/check.sh` 를 돌린다.
4. 브랜치를 만들어 PR을 연다. `check`가 통과하면 머지한다. 머지하면 자동 배포된다.

`master`는 보호돼 있어 직접 푸시할 수 없다. 배포 저장소는 손으로 고치지 않는다. 다음 배포가 덮어쓴다.

## 만든 것 추가

`src/lib/projects.ts`에 항목을 더한다. 제품 포인트 색은 `src/app/globals.css`의 `--p-<id>`와 `.<id> { --accent: ... }`에 정의한다. 출시 전이면 상태에 사실대로 쓴다.

## 구조 메모

- 글 주소는 예전 Jekyll과 같다(`/제목`). `scripts/live-urls.txt`가 그 계약이고 `check.sh`가 검사한다.
- 브랜드명은 `src/lib/site.ts`가 원본이고 `scripts/postbuild.mjs`의 `BRAND`와 같아야 한다(`check.sh`가 검사). 자리표시자(`BRAND`)로는 배포되지 않는다.
- 분석은 GA4다. 운영 빌드에서만 들어간다. 댓글(Disqus)은 "댓글 보기"를 눌렀을 때만 불러온다.
