export type Job = {
  company: string
  team: string
  title: string
  period: string
  summary?: string
  groups: { title?: string; items: string[] }[]
}

export const jobs: Job[] = [
  {
    company: '㈜리얼타임메디체크',
    team: '기업부설연구소',
    title: '연구원 · 프론트엔드',
    period: '2024.02 — 재직 중',
    summary: '웹 서비스 및 모바일 앱 구축, 기능 개발 및 유지보수와 함께 성능 최적화, 코드 리팩토링, 마이그레이션 및 서비스 개선 수행',
    groups: [
      {
        title: '웹 서비스 개발',
        items: [
          'React / Next.js 기반 웹 서비스 구축 및 기능 개발, 유지보수 (안심예방접종 통합서비스 · VD-IMS · PV-IMS · 전자예진 웹앱 · 회사 소개 홈페이지)',
          '측정 기반 성능 최적화: 초기 번들 -48%, 실사용자 성능 측정(RUM) 구축으로 모바일 CLS 불량 44.4% → 0%',
          'Rsbuild 기반 Module Federation 모노레포 단독 설계 및 변경분만 빌드·배포하는 CI 구축 (PV-IMS)',
          'pnpm + Turborepo + Vite 기반 모노레포 신규 설계·단독 구축 및 nginx · Let\'s Encrypt HTTPS 배포 인프라 구성 (전자예진 웹앱)',
          '회사 소개 홈페이지 GitHub Actions CI/CD(PR 변경분 검사 · 운영 배포) 구성',
          'TanStack Query / Jotai 기반 상태 관리 개선, 화면 이동 중복 요청 -58%(SSE 전환)',
          'i18n 다국어 확장(5개 언어 추가, 총 10개 로케일), Axios Interceptor 기반 인증·토큰 자동 갱신',
          'Sentry 에러 모니터링 도입 · GA4 기반 기관별 기능 사용 통계 구축',
        ],
      },
      {
        title: '모바일 하이브리드 앱 개발',
        items: ['Vue / Ionic / Capacitor 기반 하이브리드 앱 개발 (FCM 푸시 · 딥링크 OAuth · iOS 네이티브 푸시 토큰 브릿지 · 접근성 · App Store 심사 대응)'],
      },
      {
        title: 'Flutter 기반 앱 개발',
        items: ['Flutter 앱 개발 + GitHub Actions CI/CD · Google Drive OTA 자동 배포'],
      },
    ],
  },
  {
    company: '㈜버츄얼드림',
    team: 'UI/UX팀',
    title: '사원 · 퍼블리셔',
    period: '2022.10 — 2023.07',
    groups: [
      {
        items: [
          'HTML / CSS / JavaScript / jQuery 기반 웹 퍼블리싱 및 UI/UX 디자인 업무',
          'Photoshop / Illustrator / Figma 활용 디자인 작업',
        ],
      },
    ],
  },
]
