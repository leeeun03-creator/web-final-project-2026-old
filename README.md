# 기획서

## 1. 주제 · 브랜드명 · 타깃

- 주제
  - 브랜드 소개 (베이커리)
- 브랜드명
  - 몽글 (가상 브랜드)
  - 미리 예약하고 픽업하는 동네 빵집
  - 슬로건: "줄 서지 말고, 미리 담아두세요"
- 타깃
  - 출근·등교 전에 기다리지 않고 빵을 받아 가고 싶은 직장인·학생
  - 인기 빵이 품절되기 전에 미리 사 두고 싶은 20대·30대 빵지순례족
  - 모임·행사 때문에 빵을 많이 주문하는 단체 손님

## 2. 페이지 구성 (섹션 4개 이상)

- 공통
  - 헤더: 로고, 메뉴(홈 · 히스토리 · 제품 · 매장 안내 · 빵 픽업 예약), 다크모드 버튼
  - 모바일 헤더: 로고와 햄버거 버튼만, 다크모드 버튼은 햄버거 메뉴 안에
  - 푸터: 주소, 영업시간, 전화번호, 저작권 문구
  - 로고 → 메인 페이지, 메뉴의 '빵 픽업 예약' → 문의 페이지
- index.html (메인)
  - 히어로: 빵 사진 슬라이드, 메인 문구, 빵 예약하기 · 메뉴 보기 버튼
  - 히스토리: 빵집 연혁 타임라인 (2019 → 2021 → 2023 → 2026)
  - 제품: 대표 빵 6개 카드 (소금빵, 무화과 깜빠뉴, 우유 식빵, 크루아상, 얼그레이 스콘, 바게트)
  - 매장 안내: 영업시간, 주소, 전화번호, 지도 이미지, 매장 사진, 예약 배너
  - 섹션마다 모양 다르게: 슬라이더 / 타임라인 / 카드 그리드 / 2단
- contact.html (빵 픽업 예약)
  - 왼쪽 예약 안내, 오른쪽 예약 폼
  - 입력 항목: 이름(필수), 연락처(필수), 이메일(선택), 문의 유형(필수), 픽업 날짜(필수), 빵 종류, 요청사항
  - 빵 종류: '빵 고르기' 버튼 → 모달에서 빵마다 − / + 로 수량 선택
  - 고른 빵은 신청서에 카드(사진, 이름, 수량, 금액)와 합계로 표시, 수정은 모달에서만
  - 예약 신청: 실제 전송 없이, 입력이 다 맞으면 성공 모달
- 와이어프레임 (Figma)

  | 메인 PC | 메인 모바일 | 예약 PC | 예약 모바일 |
  |---|---|---|---|
  | <img src="readme-img/wf-index-pc.png" width="260" alt="메인 PC 와이어프레임"> | <img src="readme-img/wf-index-mobile.png" width="110" alt="메인 모바일 와이어프레임"> | <img src="readme-img/wf-contact-pc.png" width="260" alt="예약 PC 와이어프레임"> | <img src="readme-img/wf-contact-mobile.png" width="110" alt="예약 모바일 와이어프레임"> |

- 색 · 폰트
  - 색: 크림·베이지 바탕 + 브라운, 포인트 연두색(피스타치오)
  - 폰트: Pretendard (로고만 Dongle)
  - 디자인 시스템·시안은 [DESIGN.md](./DESIGN.md)에 따로 정리

## 3. 사용할 라이브러리와 이유

- Swiper (메인 히어로)
  - 빵 사진이 자동으로 넘어가게 해서 첫 화면에서 빵집 분위기를 보여 주려고
- Flatpickr (픽업 날짜)
  - 날짜를 직접 치지 않고 달력에서 고를 수 있어서
  - 하루 전 예약이라 오늘까지는 못 고르고 내일부터 고르게 막을 수 있어서

## 4. 필수 요건 배치 계획

- 반응형
  - 모바일: 767px 이하
  - 태블릿: 768px 이상 1439px 이하
  - PC: 1440px 이상
  - 제품 카드 3열 → 2열, 타임라인 4칸 → 2칸 → 세로 1줄
  - 모바일은 메뉴를 숨기고 햄버거 버튼으로 열기
- 다크모드
  - 다크모드 버튼 클릭 → body에 `dark-mode` 클래스 붙였다 떼기
  - 색은 CSS 변수로, `body.dark-mode`에서 변수 값만 바꾸기
  - 두 페이지 모두 적용
- 모달
  - 문의 페이지: 빵 선택 모달, 예약 성공 모달
  - `.modal`에 `open` 클래스를 붙이면 열리고, 떼면 닫힘
  - 빵 선택 모달은 '선택 완료' 버튼이나 바깥 어두운 부분, 성공 모달은 '확인' 버튼을 누르면 닫힘
- 폼 에러 확인
  - 필수: 이름, 연락처, 문의 유형, 픽업 날짜
  - 이름은 2글자 이상, 한글·영어만
  - 연락처는 010-0000-0000 형식 검사
  - 이메일은 입력했을 때만 형식 검사
  - 빵은 예약이면 1개 이상, 단체 주문이면 10개 이상
  - 틀리면 입력칸 아래에 빨간 에러 문구
- 라이브러리
  - 메인 히어로 Swiper, 문의 페이지 픽업 날짜 Flatpickr

# 코드 설명

## 문항 1. 다크모드 토글 흐름

```js
// js/main.js
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

themeBtn.addEventListener('click', function () {
  body.classList.toggle('dark-mode');
});
```

1. **이벤트**: 헤더의 `.theme-btn` 버튼을 `querySelector`로 찾아 `themeBtn`에 담고, `addEventListener`로 `click` 이벤트를 연결함
2. **함수**: 버튼을 누르면 익명 함수가 실행되고, 그 안에서 `body.classList.toggle('dark-mode')`를 실행함
3. **클래스 변화**: `toggle`은 body에 `dark-mode`가 없으면 붙이고, 있으면 뗌
4. **CSS 연결**: `css/style.css`의 `:root`에 라이트 색 변수(`--bg`, `--text` 등)를 두고, `body.dark-mode`에 같은 변수를 다크 색으로 다시 정함. 요소들은 `var(--bg)`처럼 변수로 색을 쓰기 때문에 `dark-mode`가 붙으면 화면 색이 한 번에 바뀜

```css
:root { --bg: #FFF8EF; --text: #3B2A20; }
body.dark-mode { --bg: #1C1A18; --text: #F3EEE8; }
body { background: var(--bg); color: var(--text); }
```

## 문항 2. 반응형 영역: 모바일 헤더 메뉴

```html
<header class="header">
  <a href="index.html" class="logo">...</a>
  <nav class="gnb">
    <ul class="gnb-list">...</ul>
    <button type="button" class="theme-btn">...</button>
  </nav>
  <button type="button" class="menu-btn">...</button>
</header>
```

- PC에선 `.header` 안에 로고, 메뉴(`.gnb`), 다크모드 버튼이 한 줄로 보이고 햄버거(`.menu-btn`)는 `display: none`으로 숨김
- `@media (max-width: 767px)`에서 바뀌는 속성
  - `.header`: `height` 80px → 64px, `justify-content: space-between` → 로고는 왼쪽, 햄버거는 오른쪽
  - `.menu-btn`: `display: none` → `flex` → 햄버거 버튼이 보임
  - `.gnb`: `display: none`, `position: fixed` → 메뉴가 숨겨지고, 열리면 헤더 아래 화면을 덮음
  - `.gnb.open`: `display: flex` → `open`이 붙으면 메뉴가 보임
  - `.gnb-list`: `flex-direction: column` → 메뉴가 가로에서 세로로 바뀜
- 햄버거를 누르면 `js/main.js`에서 `gnb.classList.toggle('open')`으로 메뉴가 열리고 닫힘
