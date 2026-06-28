#요구사항 명세서

**프로젝트명:** Personal Portfolio Website  
**유형:** Single Page Application (SPA)  
**작성일:** 2026-05-03  
**기술스택:** HTML5 / CSS3 / Vanilla JS (또는 React)

---

## 1. 전체 구조 개요

```
[Navbar]
  ↓
[Hero]          ← 최초 진입 화면
  ↓
[About]         ← 자기소개
  ↓
[Skills]        ← 기술 스택
  ↓
[Experience]    ← 경력/이력
  ↓
[Projects]      ← 포트폴리오 작업물
  ↓
[Contact]       ← 연락처
  ↓
[Footer]
```

---

## 2. 공통 요구사항

| 항목 | 내용 |
|---|---|
| 반응형 | Mobile / Tablet / Desktop 3단계 대응 (Breakpoint: 768px / 1024px) |
| 스크롤 애니메이션 | 섹션 진입 시 Fade-in / Slide-up 효과 (Intersection Observer API) |
| 스무스 스크롤 | 앵커 이동 시 부드러운 스크롤 (`scroll-behavior: smooth`) |
| 다크모드 | 토글 스위치로 Light ↔ Dark 전환, `localStorage`에 설정 저장 |
| 색상 테마 | CSS 변수(`--primary`, `--bg`, `--text` 등)로 테마 일괄 관리 |
| 폰트 | Google Fonts 사용 (Display: Playfair Display, Body: Inter 또는 Pretendard) |
| 성능 | 이미지 WebP 사용, Lazy Loading 적용 |

---

## 3. 섹션별 기능 명세

### 3.1 Navbar (고정 헤더)

**동작 조건**
- 최초: 투명 배경 → 스크롤 50px 이상 시 배경색 + 그림자 전환 (CSS transition)
- 모바일: 햄버거 메뉴 아이콘 클릭 시 풀스크린 또는 슬라이드 드로어 메뉴 표시
- 현재 보이는 섹션에 해당하는 메뉴 아이템 Active 표시 (Intersection Observer)

**구성 요소**

| 요소 | 설명 |
|---|---|
| 로고/이름 | 클릭 시 최상단 이동 |
| 메뉴 링크 | About / Skills / Experience / Projects / Contact |
| 다크모드 토글 | 우측 상단 Sun/Moon 아이콘 버튼 |
| 햄버거 버튼 | 모바일 전용 노출, 클릭 시 메뉴 열기/닫기 |

---

### 3.2 Hero (메인 배너)

**레이아웃:** 뷰포트 100vh, 수직/수평 중앙 정렬

**구성 요소**

| 요소 | 설명 |
|---|---|
| 인사 텍스트 | "안녕하세요," 또는 "Hello, I'm" |
| 이름 | 큰 Display 폰트, 강조 색상 |
| 직함 타이핑 효과 | 직무명 2~3개를 순환 타이핑 (TypeIt.js 또는 직접 구현) |
| 소개 한줄 | 본인을 설명하는 1~2문장 |
| CTA 버튼 2개 | "프로젝트 보기" (Projects 섹션 이동) / "이력서 다운로드" (PDF 다운로드) |
| 소셜 링크 아이콘 | GitHub / LinkedIn / Email (SVG 아이콘, 호버 효과) |
| 스크롤 유도 | 하단 바운싱 화살표 또는 "Scroll Down" 애니메이션 |

---

### 3.3 About (자기소개)

**레이아웃:** 2컬럼 (프로필 이미지 | 텍스트), 모바일 1컬럼

**구성 요소**

| 요소 | 설명 |
|---|---|
| 프로필 이미지 | 원형 또는 라운드 처리, 호버 시 경계선 애니메이션 |
| 소개 텍스트 | 3~4단락 분량의 자기소개 |
| 개인정보 그리드 | 이름 / 이메일 / 위치 / 가용여부 등 Key-Value 형태 |
| "더 알아보기" 버튼 | 이력서 PDF 다운로드 또는 외부 링크 |

---

### 3.4 Skills (기술 스택)

**레이아웃:** 카테고리별 탭 + 카드 그리드

**기능 상세**

| 기능 | 설명 |
|---|---|
| 카테고리 탭 | Frontend / Backend / Tools & Others 탭 클릭으로 필터링 |
| 기술 카드 | 아이콘 + 기술명 + 숙련도 레이블(Familiar/Proficient/Expert) |
| 진입 애니메이션 | 카드 Stagger Fade-in (순서대로 시차 등장) |

> 숙련도 바(Progress Bar) 방식은 주관적 오해를 줄 수 있어 레이블 방식 권장

---

### 3.5 Experience (경력 타임라인)

**레이아웃:** 수직 타임라인 (중앙선 기준 좌우 교차), 모바일 단방향

**구성 요소 (항목당)**

| 요소 | 설명 |
|---|---|
| 기간 | "2021.03 ~ 현재" 형식 |
| 회사명 / 직책 | Bold 강조 |
| 주요 업무 | 불릿 리스트 3~5개 |
| 사용 기술 태그 | 칩(Chip) 형태 배지 |

---

### 3.6 Projects (포트폴리오 갤러리)

**레이아웃:** 3컬럼 카드 그리드, 모바일 1컬럼

**기능 상세**

| 기능 | 설명 |
|---|---|
| 필터 탭 | 전체 / 웹 / 앱 / 디자인 등 카테고리 필터링 (CSS display toggle) |
| 프로젝트 카드 | 썸네일 이미지 + 프로젝트명 + 한줄 설명 + 기술 태그 |
| 카드 호버 | 오버레이 등장 + GitHub / Live Demo 버튼 표시 |
| 모달 팝업 | 카드 클릭 시 상세 정보 모달 (스크린샷 슬라이더 + 상세 설명 + 링크) |
| 모달 닫기 | X 버튼 / 배경 클릭 / ESC 키 |

---

### 3.7 Contact (연락처)

**레이아웃:** 2컬럼 (연락처 정보 | 문의 폼), 모바일 1컬럼

**문의 폼 필드**

| 필드 | 유효성 검사 |
|---|---|
| 이름 | 필수, 2자 이상 |
| 이메일 | 필수, 이메일 형식 정규식 검사 |
| 제목 | 선택 |
| 메시지 | 필수, 10자 이상 |
| 전송 버튼 | 로딩 스피너 표시 → 성공/실패 토스트 메시지 |

**폼 전송 방식:** EmailJS API 연동 (백엔드 없이 이메일 수신)

**연락처 정보 요소:** 이메일 / 전화번호(선택) / 위치 / 소셜 링크

---

### 3.8 Footer

| 요소 | 설명 |
|---|---|
| 카피라이트 | "© 2026 [이름]. All rights reserved." |
| 상단 이동 버튼 | 우측 하단 고정 FAB 버튼, 스크롤 300px 이상 시 노출 |
| 소셜 링크 | 아이콘 반복 표시 |

---

## 4. 애니메이션 명세

| 애니메이션 | 적용 위치 | 구현 방법 |
|---|---|---|
| 타이핑 효과 | Hero 직함 | `setInterval` + 커서 깜빡임 |
| 스크롤 Fade-in | 전 섹션 공통 | `IntersectionObserver` + CSS class toggle |
| Stagger 등장 | Skills 카드, Project 카드 | `animation-delay` 순차 부여 |
| 타임라인 드로잉 | Experience 중앙선 | `stroke-dashoffset` SVG 애니메이션 |
| 숫자 카운팅 | About 통계 수치 | `requestAnimationFrame` 카운트업 |
| 호버 카드 리프트 | Project 카드 | `transform: translateY(-8px)` + `box-shadow` |
| 모달 전환 | Project 상세 | `opacity` + `scale` 트랜지션 |

---

## 5. SEO / 메타 설정

```html
<meta name="description" content="[이름]의 개인 포트폴리오 — [직무] 전문가">
<meta property="og:title" content="[이름] | Portfolio">
<meta property="og:image" content="og-thumbnail.png">  <!-- 1200×630px -->
<meta property="og:url" content="https://[도메인]">
<link rel="canonical" href="https://[도메인]">
```

- 시맨틱 태그 사용 (`<header>`, `<section>`, `<article>`, `<footer>`)
- 이미지 `alt` 속성 필수 입력
- `aria-label` 적용 (버튼, 링크 등 접근성)

---

## 6. 배포 환경

| 항목 | 내용 |
|---|---|
| 호스팅 | GitHub Pages / Vercel / Netlify (정적 배포) |
| 도메인 | 커스텀 도메인 연결 권장 |
| HTTPS | Let's Encrypt 자동 적용 (Vercel/Netlify 기본 제공) |
| CI/CD | `main` 브랜치 푸시 시 자동 배포 |

---

## 7. 개발 우선순위

| 우선순위 | 섹션/기능 |
|---|---|
| P0 (필수) | Navbar, Hero, About, Projects, Contact, 반응형 |
| P1 (권장) | Skills, Experience, 다크모드, 스크롤 애니메이션 |
| P2 (선택) | 프로젝트 모달, 타이핑 효과, 숫자 카운팅, SEO |

---

*P0 완료 후 P1 → P2 순서로 구현하며, 단계별 브라우저 테스트(Chrome / Safari / Firefox) 병행 권장*