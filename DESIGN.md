# 괌 여행 페이지 디자인

## Inherited system
싱가포르 일정표의 SUIT Variable, white #fff, ink #1b2940, secondary #536174, accent #b82e3e, line #e0e5eb, warning #875327을 계승. 글자 대비는 본문 4.5:1 기준. 자체 호스팅 서체와 OFL 제공.

## Layout
1184px 컨테이너. 768px부터 360px/유동 2열 시간표, 모바일 1열. 날짜 레일 sticky, 세부 가이드는 정적 목록과 details. 시간행을 그림자 카드로 바꾸지 않는다. 안내표지는 상태가 필요한 곳에만 쓴다.

## Behavior
5개 날짜 탭과 키보드 좌우/Home/End, 이전/다음, 일별/전체 표, 해시 직접 진입, 기기 로컬 체크리스트, 인쇄. 화면 간 색/자간/아이콘 어휘는 동일. reduced-motion 경로. 외부 지도는 새 창, noopener noreferrer.

## Photography
대표사진과 5일의 사진은 서로 다른 원본을 사용한다. 날짜별로 진에어 항공기·투몬 수중 생태·차모로 빌리지·투몬 야자수와 하늘·괌 공항을 매핑한다. 퍼블릭 도메인과 CC BY 사진을 자체 호스팅하며 저작자·라이선스를 하단 사진 출처에서 확인할 수 있다. 사진은 예약 항공편·객실·연말 프로그램·실제 시야의 증거가 아니다. PHOTO_SOURCES.json과 asset sidecar/XMP에 원본·작가·변환·해시를 기록. 긴 안내 문구는 humanizer로 다듬되 날짜·금액·미확정 조건과 itinerary data는 유지한다.

## Credit
Unslop by Damir Sokolovsky (@heydamir), CC BY 4.0. 싱가포르 페이지의 동일한 디자인 정리 원칙을 사용.
