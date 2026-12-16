export type SkillGroup = { category: string; caption: string; items: string[] }

/** 이름은 projects.ts 의 stack 표기와 맞춘다 → 스킬을 누르면 쓴 프로젝트를 찾아 준다 */
export const skillGroups: SkillGroup[] = [
  { category: 'Language', caption: '언어', items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Dart'] },
  { category: 'Framework', caption: '웹 · 모바일', items: ['React', 'Next.js', 'Vue.js', 'Flutter', 'Node.js'] },
  { category: 'State · Data', caption: '상태 · 서버 데이터 · 검증', items: ['TanStack Query', 'Jotai', 'Zustand', 'Axios', 'Zod', 'react-hook-form'] },
  { category: 'UI', caption: '스타일 · 컴포넌트', items: ['Tailwind CSS', 'shadcn/ui', 'i18next'] },
  { category: 'Build · Monorepo', caption: '빌드 · 아키텍처', items: ['Vite', 'Rspack', 'Rsbuild', 'Module Federation', 'Turborepo', 'pnpm'] },
  { category: 'Quality · Observability', caption: '측정 · 모니터링 · 테스트', items: ['web-vitals', 'Lighthouse CLI', 'GA4', 'Sentry', 'Vitest'] },
  { category: 'Infra · DevOps', caption: '배포 · 운영', items: ['GitHub Actions', 'NGINX', "Let's Encrypt", 'Firebase'] },
  { category: 'Hybrid', caption: '하이브리드 앱', items: ['Ionic', 'Capacitor', 'FCM'] },
]
