# 바른몸 정형외과 공식 홈페이지

> 통증을 바로잡고, 몸을 바로 세우는 병원

---

## 파일 구조

```
my-second-app/
├── index.html            ← 메인 페이지
├── about.html            ← 병원소개
├── programs.html         ← 진료 프로그램
├── cases.html            ← 치료 사례 & 후기
├── contact.html          ← 상담 · 예약
├── styles.css            ← 전체 스타일
├── main.js               ← 인터랙션 스크립트
├── figma_standalone.html ← 피그마 html.to.design 전용 (CSS 인라인)
├── package.json
└── images/
    ├── README.txt            ← 이미지 배치 가이드
    ├── pelvis-pain.jpg       ← 골반/천골 통증 이미지 (교체)
    ├── manual-therapy.jpg    ← 도수치료실 사진 (교체)
    ├── exercise-therapy.jpg  ← 운동치료실 사진 (교체)
    └── doctor-photo.jpg      ← 대표원장 사진 (교체)
```

---

## 피그마 html.to.design 사용 방법

### 방법 1 — HTML 붙여넣기 (가장 간단, 추천)

> CSS가 모두 내장된 `figma_standalone.html` 파일을 사용합니다.

1. Figma 실행 → 플러그인 메뉴 → **html.to.design** 실행
2. 플러그인 상단 탭에서 **"Paste HTML"** 선택
3. `figma_standalone.html` 파일을 텍스트 편집기로 열기
4. 전체 내용 복사 (`Ctrl+A` → `Ctrl+C`)
5. 플러그인의 HTML 입력란에 붙여넣기
6. **Import** 클릭 → Figma 프레임으로 자동 변환

---

### 방법 2 — 로컬 서버 URL 사용 (전체 5페이지 가져오기)

> 로컬 서버를 실행한 뒤 `http://localhost:3000` URL을 사용합니다.

**① 서버 실행 (터미널)**

```bash
cd my-second-app
npx serve . --port 3000
```

또는

```bash
npm start
```

**② 피그마에서 가져오기**

1. Figma → 플러그인 → **html.to.design** 실행
2. **"Import from URL"** 탭 선택
3. 아래 주소 입력:

| 페이지 | URL |
|---|---|
| 메인 | `http://localhost:3000` |
| 병원소개 | `http://localhost:3000/about.html` |
| 진료 프로그램 | `http://localhost:3000/programs.html` |
| 치료 사례 | `http://localhost:3000/cases.html` |
| 상담·예약 | `http://localhost:3000/contact.html` |

4. **Import** 클릭 → 각 페이지가 Figma 프레임으로 변환

---

### 권장 html.to.design 설정값

| 설정 항목 | 권장값 |
|---|---|
| Viewport Width | `1440` (데스크탑) / `390` (모바일) |
| Scale | `1x` |
| Use Figma auto-layout | ON |
| Import images | ON |

---

## 이미지 교체 방법

`images/` 폴더에 아래 파일명으로 저장하면 자동 적용됩니다.

| 파일명 | 사용 위치 |
|---|---|
| `pelvis-pain.jpg` | 히어로 섹션, 허리 통증 프로그램 |
| `manual-therapy.jpg` | 도수치료실 사진 섹션 |
| `exercise-therapy.jpg` | 운동치료실 사진 섹션 |
| `doctor-photo.jpg` | 치료 철학, 병원소개 |

이미지 없어도 폴백 UI가 표시되어 홈페이지는 정상 작동합니다.

---

## 로컬 미리보기 (브라우저)

```bash
npx serve . --port 3000
# → http://localhost:3000 열기
```

---

## 디자인 가이드

| 항목 | 값 |
|---|---|
| 메인 컬러 | `#0a2240` (네이비) |
| 포인트 컬러 | `#2ec4b6` (민트) |
| 배경 | `#ffffff` |
| 폰트 | Noto Sans KR |
| 최대 너비 | `1140px` |
