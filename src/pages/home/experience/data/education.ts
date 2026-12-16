export type Entry = { title: string; org: string; period: string; note?: string }

export const education: Entry[] = [
  { title: 'IT디자인융합학과', org: '경희사이버대학교 (4년제)', period: '2023.08 — 2025.08', note: '편입 · 졸업' },
  { title: '산업디자인과', org: '신안산대학교 (2·3년제)', period: '2017.03 — 2021.02', note: '졸업' },
]

export const training: Entry[] = [
  { title: '프론트엔드 개발(웹 코딩) 과정', org: '코리아 IT 아카데미', period: '2023.07 — 2024.01', note: 'JavaScript · Node.js · React · TypeScript' },
  { title: '웹 디자인 시그니처 전문가과정', org: 'SBS아카데미컴퓨터아트학원', period: '2022.11 — 2023.02', note: 'UI/UX 이론 기반 반응형 웹' },
  { title: '그래픽디자인과 반응형', org: '인컴트랜드 평생교육원', period: '2022.05 — 2022.07', note: '웹 표준 · 반응형 · 인터랙션' },
  { title: '쇼핑몰구축및 웹디자인', org: '인컴트랜드 평생교육원', period: '2021.12 — 2022.03', note: 'Photoshop · Illustrator' },
]

export const credentials: Entry[] = [
  { title: '그래픽기술자격(GTQ) 1급', org: '한국생산성본부(KPC)', period: '2022.02' },
  { title: '장려상(부센터장상)', org: '서울통일교육센터', period: '2020.10' },
]
