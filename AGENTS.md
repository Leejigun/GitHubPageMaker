# AGENTS.md

Jekyll 블로그(https://leejigun.github.io) 소스 저장소다. 빌드 결과는 별도 저장소 `Leejigun/Leejigun.github.io`로 나간다. 주인은 8년차 iOS 개발자이고 글은 iOS·Swift·클린 아키텍처·Flutter·Dart 중심이다.

## 완료

`scripts/check.sh`가 통과해야 끝이다. 실행하지 않았으면 끝났다고 말하지 않는다.

## 지도

| 경로 | 소유 |
| --- | --- |
| `_posts/` | 글. 파일명은 `작성날짜-제목.md` |
| `_config.yml` | 사이트 설정. 빌드에서 뺄 파일은 `exclude`에 둔다 |
| `_data/tags.yml` | 쓸 수 있는 태그. 글의 `tags`는 여기 정의된 소문자 태그만 쓴다 |
| `script.py` | 노션 내보내기(`origin/`)를 `_posts/`와 `assets/images/`로 변환 |
| `scripts/check.sh` | 이 저장소의 완료 검사 |
| `.github/workflows/` | PR은 검사만, `master` 푸시는 검사 후 배포 |
| `README.md` | 글쓰기와 배포 절차 |

## 글 규칙

머리말 예시다. 제목에 `**` 같은 마크다운 문법을 넣지 않는다. `date`가 미래면 로컬에서는 `--future`가 있어야 보인다.

```
---
layout: post
current: post
navigation: True
title:  "[클린 소프트웨어] 단일책임원칙(SRP)"
date:   2023-07-20 00:00:02
cover: assets/images/CS/clean_software/2023-07-20-CleanSoftware_SRP/images.png
description: "[클린 소프트웨어] 단일책임원칙(SRP)"
tags: [ cs ]
class: post-template
subclass: 'post tag-getting-started'
author: jglee
---
```

이미지는 `assets/images/{태그}/{대분류}/{제목}/{이미지}` 경로에 둔다. 노션에서 받은 경로는 이 형태로 바꿔야 한다.

## 항상

- `master`는 보호돼 있다. 브랜치에서 PR로만 바꾸고, 머지하면 자동 배포되니 머지 전에 `check`가 통과했는지 본다.
- 배포 저장소를 손으로 고치지 않는다. 다음 배포가 덮어쓴다.
- 요청한 범위만 고친다. 사용자에게 보이는 설명은 한국어로 쓴다.
