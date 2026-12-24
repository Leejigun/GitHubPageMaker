#!/usr/bin/env bash
# 운영 빌드를 만들고 결과가 깨지지 않았는지 본다. 사전 조건: npm ci
# REQUIRE_BRAND=1 이면 브랜드명이 자리표시자(BRAND)로 남은 채로는 실패한다(배포 잡이 켠다).
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { echo "FAIL: $1"; exit 1; }

npm run build >/tmp/site-build.log 2>&1 || { tail -30 /tmp/site-build.log; fail "빌드 실패"; }

# 1) 라이브 주소 계약: 예전 사이트에 있던 경로가 모두 있어야 한다(외부 링크·검색 노출 보호).
missing=0
while IFS= read -r f; do
  [ -e "out/$f" ] || { echo "없는 경로: $f"; missing=$((missing + 1)); }
done < scripts/live-urls.txt
[ "$missing" -eq 0 ] || fail "라이브 경로 ${missing}개가 빠졌다"

# 2) index.html 없는 폴더가 제목.html 옆에 있으면 GitHub Pages가 그 주소를 못 찾는다.
for d in out/*/; do
  n=$(basename "$d")
  case "$n" in _next|assets|tag) continue ;; esac
  [ -e "$d/index.html" ] || fail "index.html 없는 폴더: $n"
done

# 3) 글 수만큼 페이지가 있어야 한다(날짜·머리말 문제로 글이 조용히 빠지는 것을 막는다).
posts=$(find content/posts -name '*.md' | wc -l | tr -d ' ')
pages=$(find out -maxdepth 1 -name '*.html' | wc -l | tr -d ' ')
[ "$pages" -ge "$posts" ] || fail "글 ${posts}개인데 페이지는 ${pages}개"

# 4) 실명·연차 같은 개인 식별 문구와 로컬 주소가 공개 결과물에 없어야 한다.
grep -rlE "이지건|[0-9]+년차" out --include='*.html' --include='*.xml' | head -3 | grep . && fail "실명 또는 연차 문구가 결과물에 있다" || true
grep -q localhost out/sitemap.xml && fail "sitemap.xml에 localhost가 있다"

# 5) 브랜드명은 site.ts 한 곳이 원본이고 postbuild.mjs 값과 같아야 한다.
brand=$(sed -n 's/.*brand: "\(.*\)".*/\1/p' src/lib/site.ts | head -1)
grep -q "const BRAND = \"$brand\"" scripts/postbuild.mjs || fail "postbuild.mjs 의 BRAND 가 site.ts 와 다르다"
if [ "${REQUIRE_BRAND:-0}" = "1" ] && [ "$brand" = "BRAND" ]; then fail "브랜드명이 아직 BRAND 자리표시자다"; fi

echo "OK: 글 ${posts}개, 페이지 ${pages}개, 라이브 경로 $(wc -l < scripts/live-urls.txt | tr -d ' ')개 모두 있음"
