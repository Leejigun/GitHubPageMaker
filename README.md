# GitHub page maker
 
* https://jekyllrb-ko.github.io/docs/posts/

# 글쓰기와 배포

1. 노션에서 마크다운으로 전체 페이지를 내보내고(하위 페이지 포함) 압축을 푼다.
2. 글 폴더(마크다운과 이미지가 든 폴더)를 이 프로젝트의 `origin/` 아래에 넣는다.
3. `python3 script.py`를 실행한다. `_posts/`에 글이, `assets/images/`에 이미지가 생긴다. `origin/`의 원본은 옮겨지지 않으니 처리 뒤 직접 비운다.
4. `bundle exec jekyll serve --future`로 로컬에서 확인한다. Ruby는 `.ruby-version`을 따른다.
5. `scripts/check.sh`로 운영 빌드를 검사한다.
6. 브랜치를 만들어 PR을 연다. `check`가 통과하면 머지한다.
7. `master`에 머지되면 GitHub Actions가 빌드해서 `Leejigun/Leejigun.github.io`에 푸시하고, 그게 https://leejigun.github.io 에 반영된다.

`master`는 보호돼 있어 직접 푸시할 수 없다. 배포 저장소는 손으로 고치지 않는다. 다음 배포가 덮어쓴다.

## 빌드 실패 및 포스트가 표시되지 않을 때 확인 사항
- **사이트맵(sitemap.xml) URL 문제:** `sitemap.xml` 파일에 `localhost` 주소가 포함되는 것을 방지하고, 실제 배포 URL(`https://leejigun.github.io`)이 올바르게 반영되도록 하려면 `bundle exec jekyll build` 명령 실행 시 `JEKYLL_ENV=production` 환경 변수를 함께 사용해야 합니다. 예: `JEKYLL_ENV=production bundle exec jekyll build`


- **날짜 문제:** 포스트의 `date`가 현재 시간보다 미래로 되어 있으면 빌드에서 제외됩니다. 로컬에서 확인하려면 `bundle exec jekyll build --future` 및 `bundle exec jekyll serve --future`와 같이 `--future` 옵션을 사용하세요.
- **머리말(Front Matter) 오류:** `title`과 같은 머리말 항목에 `**` 같은 마크다운 문법이 포함되면 빌드 오류가 발생할 수 있습니다. 머리말에는 순수한 텍스트만 사용하세요.

# tag 추가
1. _data/tags에 추가할 것
2. navigation바에 그 테그를 추가할 것
   1. _includes/navigation.html
   2. href="{{site.baseurl}}tag/ios/" 에서 ios 부분이 포스트의 tag 값이다.

# 검색 기능 추가
1. https://blog.hax0r.info/2018-02-18/using-search-from-jekyll/
2. https://github.com/webhacking/light-Jekyll-search
3. UI 는 수정이 필요해 보인다.

# 구글 애널리틱스 추가
1. https://rextarx.github.io/jekyll/2017/02/03/Applying_Google_Analytics_to_a_blog_using_Jekyll/
2. https://analytics.google.com/analytics/web/?authuser=0#/a154736789w218333510p208206940/admin/tracking/tracking-code/

# 구글 검색 추가
1. https://support.google.com/webmasters/answer/7451184?hl=ko
2. https://www.google.com/search?client=safari&rls=en&sxsrf=ACYBGNTOdplzxqPut-tnLo3IJqybEvybTg%3A1576641450033&ei=qqP5XZ3gAa-2mAXM8LAQ&q=site%3Aleejigun.github.io&oq=site%3Aleejigun.github.io&gs_l=psy-ab.3...17460.17460..17996...0.0..0.130.321.2j1......0....2j1..gws-wiz.4qlPZdLVNkQ&ved=0ahUKEwid3cSMp77mAhUvG6YKHUw4DAIQ4dUDCAo&uact=5
3. https://search.google.com/search-console?resource_id=https%3A%2F%2Fleejigun.github.io%2F
