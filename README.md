# 괌 연말 가족 여행

2026.12.28~2027.1.1 모바일 정적 여행 가이드. 싱가포르 페이지의 UI를 계승한다.

## 배포
GitHub Pages: main /docs. 정적 파일만 공개. 예약번호, 가족 실명/나이, 계정, 결제 정보, private 원본은 커밋하지 않는다. `noindex`는 인증이 아니다.

## 미확정
연말 활동/스모어/셔틀 예외, 해변만으로 호텔 사이 이동, 아동 장비·동승 조건은 재확인. 식당과 액티비티는 제안이며 미예약. 로컬 체크리스트는 다른 기기·캘린더와 동기화되지 않는다.

## Preview and check
`python3 -m http.server 18767 --bind 127.0.0.1 --directory docs`
`node tests/data.test.js`
`node --check docs/app.js`
`tests/browser_checks.js`를 격리 브라우저에서 실행한다.

## Sources and credits
출처는 페이지 아래 표시. 자체 호스팅 사진의 원본과 라이선스는 PHOTO_SOURCES.json 및 assets의 sidecar. SUIT OFL 포함. Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.
