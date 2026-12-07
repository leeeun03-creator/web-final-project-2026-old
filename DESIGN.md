# 몽글 디자인 노트

> 과제 기획서는 [README.md](./README.md)에 있고, 이 파일에는 그 밖의 작업 과정(디자인 시스템 · 와이어프레임 · 시안)을 모았습니다.

---

## 1. 디자인 시스템

> 색 · 폰트 · 간격 · 모서리를 모두 **CSS 변수(디자인 토큰)** 로 정했습니다. 값은 Figma 디자인 시안에서 실제로 쓴 숫자와 같습니다.

| 라이트 | 다크 |
|---|---|
| <img src="./readme-img/design-system.jpg" width="420"> | <img src="./readme-img/design-system-dark.jpg" width="420"> |

### 1-1. 색상 · 2단계 토큰 구조

**① Primitive (단계별 팔레트)** · 색 이름 + 단계. Figma에서 쓰는 팔레트이고, 코드에는 ② 변수의 값으로만 들어감

| 팔레트 | 단계 | 용도 |
|---|---|---|
| `neutral` 크림 → 브라운 | 0 `#FFFFFF` · 50 `#FFF8EF` · 100 `#F6EADB` · 150 `#EFE3D3` · 200 `#EADBC8` · 300 `#C9B4A0` · 400 `#A88B6B` · 500 `#8A7060` · 600 `#7A6455` · 700 `#56423A` · 800 `#3B2A20` · 900 `#241A15` | 라이트 배경 · 글자 · 테두리 |
| `charcoal` 웜 차콜 | 50 `#F3EEE8` · 100 `#E2DCD5` · 200 `#BDB4AA` · 300 `#9C938A` · 400 `#7A726A` · 500 `#5C5650` · 600 `#45403B` · 650 `#3A3633` · 700 `#2F2C29` · 800 `#262321` · 900 `#1C1A18` | 다크 배경 · 글자 · 테두리 |
| `brown` 빵 껍질 | 50 `#FBF1E8` · 100 `#F3DCC8` · 200 `#E9C2A0` · 300 `#E5A877` · 400 `#C98652` · 500 `#A8673C` · 600 `#94552E` · 700 `#7A4426` · 800 `#5E3A26` · 900 `#42281A` | 브랜드 (로고 · 가격 · 예약 배너) |
| `pistachio` | 50 `#F3F7EC` · 100 `#E3EDD3` · 200 `#C9E4A2` · 300 `#B9D49A` · 400 `#A8C686` · 500 `#97B873` · 600 `#7A9A55` · 700 `#4F6B32` · 800 `#3D5427` · 900 `#2D3D1D` | 버튼 · 포인트 |
| `butter` | 50 `#FFF6EA` · 100 `#FDE8CC` · 200 `#F9D6AA` · 300 `#F4C38E` · 400 `#EBAA66` · 500 `#D98E45` | 배지 |
| `red` | 50 `#FDEEEC` · 100 `#F9D3CF` · 300 `#F08A80` · 500 `#BE463D` · 700 `#8E2F28` | 에러 |

**② Semantic (용도별 토큰)** · 컴포넌트는 이것만 사용. 다크모드는 `body.dark-mode`에서 참조만 바꿈 (다크 배경은 갈색을 뺀 웜 차콜)

| 토큰 | 용도 | Light | Dark | 대비 (L / D) |
|---|---|---|---|---|
| `--bg` | 페이지 배경 | neutral-50 | charcoal-900 | |
| `--surface` | 카드 · 입력칸 · 모달 | neutral-0 | charcoal-800 | |
| `--surface-2` | 섹션 배경 · 푸터 · 고른 빵 카드 | neutral-100 | charcoal-700 | |
| `--surface-3` | 스테퍼 · 진한 면 | neutral-150 | charcoal-650 | |
| `--border` | 카드 · 구분선 (장식) | neutral-200 | charcoal-600 | |
| `--border-strong` | 입력칸 테두리 | neutral-400 | charcoal-400 | 3.2 / 3.3 ✓ |
| `--text` | 본문 글자 | neutral-800 | charcoal-50 | 13.0 / 15.0 ✓ |
| `--text-muted` | 보조 글자 | neutral-600 | charcoal-200 | 5.6 / 7.6 ✓ |
| `--button` | 채운 버튼 배경 | pistachio-200 | pistachio-300 | |
| `--button-text` | 채운 버튼 글자 | neutral-800 | charcoal-900 | 9.8 / 10.7 ✓ |
| `--point` | 포인트 점 · 칩 · 포커스 링 | pistachio-400 | pistachio-300 | |
| `--point-text` | 글자용 피스타치오 | pistachio-700 | pistachio-300 | 5.1 / 8.6 ✓ |
| `--brand` | 로고 · 가격 · 테두리 버튼 | brown-600 | brown-300 | 5.5 / 8.4 ✓ |
| `--banner` | 예약 배너 배경 (제목 흰색, 설명 neutral-100) | brown-800 | brown-800 | 10.0 · 8.4 ✓ |
| `--error` | 에러 테두리 · 문구 | red-500 | red-300 | 5.1 / 6.4 ✓ |

- 대비는 WCAG 2.1 AA 기준(글자 4.5:1, 큰 글자 · UI 테두리 3:1)으로 모두 통과했습니다.
- 피스타치오는 채운 버튼과 점 · 칩 · 포커스 링에만 조금 씁니다. 버튼 글자는 흰색이면 대비가 모자라서 진한 브라운(`--button-text`)을 씁니다.

### 1-2. 타이포그래피 (Pretendard · 최소 12px)

글자는 모두 **Pretendard** 한 가지로 통일하고, 위계는 크기와 굵기 4단계(Bold 700 · SemiBold 600 · Medium 500 · Regular 400)로만 나눴습니다. 크기와 행간은 짝수 px입니다. 로고 워드마크 '몽글'만 **Dongle Bold**(자간 4%)를 씁니다.

| 토큰 | 굵기 | 크기 PC / 모바일 | 행간 PC / 모바일 | 쓰는 곳 |
|---|---|---|---|---|
| H1 | Bold 700 | 56 / 32 | 74 / 42 | 히어로 카피 |
| H2 | Bold 700 | 48 / 30 | 62 / 40 | 페이지 제목 |
| H3 | Bold 700 | 40 / 26 | 52 / 36 | 섹션 제목 |
| H4 | Bold 700 | 30 / 24 | 40 / 32 | 예약 배너 · 모달 제목 |
| H5 | Bold 700 | 28 / 22 | 36 / 32 | 예약 안내 · 신청서 · 성공 모달 |
| H6 | Bold 700 | 24 / 20 | 32 / 28 | 합계 금액 |
| T1 | Bold 700 | 22 / 16 | 32 / 22 | 메뉴 카드 빵 이름 |
| T2 | Bold 700 | 20 / 16 | 28 / 22 | 히스토리 카드 제목 |
| T3 | SemiBold 600 | 18 / 18 | 26 / 26 | 고른 빵 이름 · 소계 |
| T4 | SemiBold 600 | 16 / 16 | 24 / 24 | 버튼 글자 |
| B1 | Regular 400 | 18 / 16 | 28 / 26 | 히어로 · 섹션 설명 |
| B2 | Regular 400 | 16 / 14 | 26 / 22 | 본문 · 입력칸 · 메뉴(Medium 500) |
| B3 | Regular 400 | 14 / 14 | 22 / 22 | 보조 설명 · 주소 · 푸터 |
| B4 | Regular 400 | 12 / 12 | 20 / 20 | 캡션 · (선택) · 힌트 |
| Label | SemiBold 600 | 14 / 12 | 22 / 20 | 영문 섹션 라벨 (OUR STORY) |

코드에서는 토큰 이름 대신 `.hero-title`(H1), `.sec-h2`(H3), `.menu-name`(T1)처럼 각 요소 클래스에 같은 크기를 넣었습니다.

### 1-3. 간격 · 모서리 · 컴포넌트

- 간격: 짝수, 대부분 4의 배수 (4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 160px). 섹션 위아래는 PC 160 · 모바일 80
- 모서리: 입력칸 · 스테퍼 12(모바일 입력칸 16) · 작은 사진 16 · 사진 · 고른 빵 카드 20 · 메뉴 카드 28(모바일 22) · 모달 · 예약 배너 32(모바일 28) · 버튼 · 칩 알약형
- 헤더 높이: PC 80 · 모바일 64
- 버튼: 높이 48 (위아래 패딩 12 + 행간 24), 좌우 패딩 24 (작은 '빵 고르기'는 16), 글자 가운데 정렬. 채운 버튼은 피스타치오, 테두리 버튼은 브라운 선
- 입력칸: 높이 52(모바일 50). 에러는 9주차 `.field.error` 구조 (빨간 테두리 + 칸 아래 문구)

---

## 2. 와이어프레임

> 색 · 폰트 없이 회색 상자와 선만으로 **배치**를 정한 로우파이 와이어프레임입니다. Figma로 제작했고, X 상자는 사진 자리입니다.
> 기준 폭: PC 1440px, 모바일 390px · [Figma 파일](https://www.figma.com/design/nSkhGOdqYUDihg3ywmdSD5)

### index.html

| PC | 모바일 | 모바일 햄버거 메뉴 열림 |
|---|---|---|
| <img src="./readme-img/wf-index-pc.png" width="480"> | <img src="./readme-img/wf-index-mobile.png" width="200"> | <img src="./readme-img/wf-menu-open-mobile.png" width="200"> |

### contact.html (빵 픽업 예약)

| PC | 모바일 |
|---|---|
| <img src="./readme-img/wf-contact-pc.png" width="480"> | <img src="./readme-img/wf-contact-mobile.png" width="200"> |

### 모달

| | PC | 모바일 |
|---|---|---|
| ① 빵 선택 모달 | <img src="./readme-img/wf-modal-bread-pc.png" width="480"> | <img src="./readme-img/wf-modal-bread-mobile.png" width="200"> |
| ② 성공 모달 | <img src="./readme-img/wf-modal-success-pc.png" width="480"> | <img src="./readme-img/wf-modal-success-mobile.png" width="200"> |

---

## 3. 디자인 시안

> 와이어프레임 배치에 1장의 디자인 시스템(색 · 폰트 · 간격)을 입힌 하이파이 시안입니다. Figma 변수로 라이트 / 다크 모드를 한 번에 관리합니다. · [Figma 파일](https://www.figma.com/design/nSkhGOdqYUDihg3ywmdSD5) '디자인 시안' 페이지

| index PC | index PC 다크모드 | contact 모바일 | contact 모바일 다크모드 |
|---|---|---|---|
| <img src="./readme-img/hi-index-pc.jpg" width="260"> | <img src="./readme-img/hi-index-pc-dark.jpg" width="260"> | <img src="./readme-img/hi-contact-mobile.jpg" width="140"> | <img src="./readme-img/hi-contact-mobile-dark.jpg" width="140"> |
