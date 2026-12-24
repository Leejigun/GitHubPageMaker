#!/usr/bin/env bash
# 운영(production) 설정으로 빌드하고 결과가 깨지지 않았는지 본다.
set -euo pipefail
cd "$(dirname "$0")/.."

out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
log=$(JEKYLL_ENV=production bundle exec jekyll build -d "$out" 2>&1) || { echo "$log"; exit 1; }

fail() { echo "FAIL: $1"; exit 1; }

# 사이트맵에 로컬 주소가 섞이면 검색 등록이 깨진다 (README 참고).
grep -q localhost "$out/sitemap.xml" && fail "sitemap.xml에 localhost가 있다"
# 템플릿 오류는 빌드가 통과해도 본문에 글자로 남는다.
grep -rlE "Liquid (error|Exception)" "$out" && fail "Liquid 오류가 출력에 있다"

# 글이 조용히 빠지는 것을 막는다(날짜·머리말 문제). 글 하나당 페이지 하나가 있어야 한다.
posts=$(find _posts -name '*.md' | wc -l | tr -d ' ')
pages=$(find "$out" -maxdepth 1 -name '*.html' | wc -l | tr -d ' ')
[ "$pages" -ge "$posts" ] || fail "글 ${posts}개인데 페이지는 ${pages}개"

echo "OK: 글 ${posts}개, 페이지 ${pages}개"
