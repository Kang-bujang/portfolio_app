export const personalInfo = {
  name: "Min Kim",
  nameKo: "김 민",
  greeting: "안녕하세요,",
  titles: ["Full Stack Developer", "Frontend Engineer", "React Specialist"],
  headline: "사용자 경험을 중심에 두고,\n아름다운 웹을 만드는 개발자입니다.",
  email: "min.kim@example.com",
  location: "Seoul, Korea",
  availability: "구직 중",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  resumeUrl: "#",
};

export const aboutInfo = {
  bio: [
    "안녕하세요, 5년차 풀스택 개발자 김민입니다. 사용자 중심의 인터페이스와 탄탄한 백엔드 아키텍처를 설계하는 것을 즐깁니다.",
    "React와 TypeScript를 주력으로 사용하며, Next.js App Router 기반의 서비스 개발 경험이 풍부합니다. 성능 최적화와 접근성 개선에 깊은 관심을 가지고 있습니다.",
    "팀원과의 원활한 소통과 코드 품질을 중시하며, 유지보수하기 쉬운 클린 코드를 작성하려고 항상 노력합니다.",
  ],
  stats: [
    { label: "년 경력", value: 5 },
    { label: "완료 프로젝트", value: 24 },
    { label: "기술 스택", value: 18 },
    { label: "만족한 클라이언트", value: 12 },
  ],
  details: [
    { label: "이름", value: "김 민" },
    { label: "이메일", value: "min.kim@example.com" },
    { label: "위치", value: "서울, 대한민국" },
    { label: "가용 여부", value: "구직 중 ✓" },
    { label: "학력", value: "컴퓨터공학, 서울대학교" },
    { label: "언어", value: "한국어, 영어" },
  ],
};

export const skills = [
  { name: "React", category: "frontend", level: "Expert" as const },
  { name: "TypeScript", category: "frontend", level: "Expert" as const },
  { name: "Next.js", category: "frontend", level: "Expert" as const },
  { name: "Tailwind CSS", category: "frontend", level: "Proficient" as const },
  { name: "Vue.js", category: "frontend", level: "Proficient" as const },
  { name: "Figma", category: "frontend", level: "Familiar" as const },
  { name: "Node.js", category: "backend", level: "Expert" as const },
  { name: "NestJS", category: "backend", level: "Proficient" as const },
  { name: "PostgreSQL", category: "backend", level: "Proficient" as const },
  { name: "MongoDB", category: "backend", level: "Proficient" as const },
  { name: "Redis", category: "backend", level: "Familiar" as const },
  { name: "GraphQL", category: "backend", level: "Familiar" as const },
  { name: "Git", category: "tools", level: "Expert" as const },
  { name: "Docker", category: "tools", level: "Proficient" as const },
  { name: "AWS", category: "tools", level: "Proficient" as const },
  { name: "Vercel", category: "tools", level: "Proficient" as const },
  { name: "Jest", category: "tools", level: "Familiar" as const },
  { name: "GitHub Actions", category: "tools", level: "Familiar" as const },
];

export type SkillLevel = "Expert" | "Proficient" | "Familiar";
export type SkillCategory = "frontend" | "backend" | "tools";

export const experiences = [
  {
    period: "2023.03 — 현재",
    company: "TechCorp Korea",
    role: "Senior Frontend Developer",
    tasks: [
      "React 기반 SaaS 플랫폼의 프론트엔드 아키텍처 설계 및 리드",
      "Next.js App Router 마이그레이션으로 페이지 로딩 속도 40% 개선",
      "디자인 시스템 구축 및 컴포넌트 라이브러리 개발 (30+ 컴포넌트)",
      "팀원 5명 코드 리뷰 및 기술 멘토링 담당",
    ],
    tags: ["React", "TypeScript", "Next.js", "Tailwind"],
  },
  {
    period: "2021.07 — 2023.02",
    company: "StartupHub Seoul",
    role: "Full Stack Developer",
    tasks: [
      "Node.js + NestJS 기반 RESTful API 설계 및 개발",
      "React + Redux를 활용한 B2B 대시보드 개발",
      "PostgreSQL 쿼리 최적화로 API 응답 속도 60% 향상",
      "AWS EC2, RDS, S3를 활용한 인프라 구성 및 배포 자동화",
    ],
    tags: ["Node.js", "NestJS", "React", "PostgreSQL", "AWS"],
  },
  {
    period: "2020.03 — 2021.06",
    company: "WebAgency Creative",
    role: "Frontend Developer",
    tasks: [
      "HTML/CSS/JavaScript 기반 반응형 웹사이트 개발 (20+ 프로젝트)",
      "Vue.js를 활용한 중소기업 인트라넷 시스템 개발",
      "웹 접근성(WCAG 2.1) 가이드라인 준수 및 개선",
    ],
    tags: ["Vue.js", "JavaScript", "HTML/CSS", "Figma"],
  },
];

export const projects = [
  {
    id: 1,
    title: "CollabBoard",
    category: "web",
    description: "실시간 협업 칸반 보드 — 팀 프로젝트 관리 도구",
    detail:
      "팀 프로젝트 관리를 위한 실시간 협업 플랫폼입니다. WebSocket을 활용한 실시간 업데이트와 드래그앤드롭 인터페이스로 직관적인 작업 관리가 가능합니다. 알림, 댓글, 첨부파일 기능을 포함합니다.",
    tags: ["Next.js", "TypeScript", "Socket.io", "PostgreSQL"],
    github: "#",
    live: "#",
    gradient: "from-violet-600 to-indigo-600",
  },
  {
    id: 2,
    title: "ShopFlow",
    category: "web",
    description: "풀스택 이커머스 플랫폼 — 결제 · 재고 · 분석",
    detail:
      "Next.js와 Stripe를 이용한 완전한 이커머스 솔루션입니다. 관리자 대시보드, 상품 관리, 결제 연동까지 전체 구현했습니다. 월 거래액 1억원 이상 처리 안정성을 검증했습니다.",
    tags: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    github: "#",
    live: "#",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    id: 3,
    title: "AIChat Studio",
    category: "app",
    description: "AI 기반 채팅 인터페이스 — OpenAI API 멀티 세션",
    detail:
      "OpenAI GPT API를 활용한 대화형 AI 인터페이스입니다. 멀티 대화 세션, 마크다운 렌더링, 대화 내보내기 기능을 제공합니다. 스트리밍 응답으로 부드러운 UX를 구현했습니다.",
    tags: ["React", "OpenAI API", "Node.js", "MongoDB"],
    github: "#",
    live: "#",
    gradient: "from-orange-500 to-rose-600",
  },
  {
    id: 4,
    title: "DevBlog CMS",
    category: "web",
    description: "개발자를 위한 헤드리스 CMS — MDX 기술 블로그",
    detail:
      "MDX 파일 기반의 정적 블로그 CMS입니다. 코드 하이라이팅, 수식 렌더링, 태그 필터링 기능을 내장하고 있으며 Vercel에 배포되어 있습니다. Lighthouse 점수 98점 이상을 유지합니다.",
    tags: ["Next.js", "MDX", "Tailwind", "Vercel"],
    github: "#",
    live: "#",
    gradient: "from-blue-600 to-cyan-600",
  },
];

export const contactInfo = {
  email: "min.kim@example.com",
  phone: "+82 10-1234-5678",
  location: "서울특별시, 대한민국",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
};
