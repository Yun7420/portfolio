export type Job = {
  company: string
  team: string
  title: string
  period: string
  summary?: string
  /** 맡은 서비스 — 성과는 projects.ts 에 있으므로 여기에는 적지 않는다 (12-16 사용자 결정: 경력은 경력만) */
  services?: string[]
  /** 프로젝트 섹션에 항목이 없는 회사만 여기에 일한 내용을 적는다 */
  groups?: { title?: string; items: string[] }[]
}

export const jobs: Job[] = [
  {
    company: '㈜리얼타임메디체크',
    team: '기업부설연구소',
    title: '연구원 · 프론트엔드',
    period: '2024.02 — 재직 중',
    summary: '웹 서비스 및 모바일 앱 구축, 기능 개발 및 유지보수와 함께 성능 최적화, 코드 리팩토링, 마이그레이션 및 서비스 개선 수행',
    services: ['안심예방접종 통합서비스', 'VD-IMS', 'PV-IMS', '전자예진 웹앱', '회사 소개 홈페이지', '우리가족백신수첩(하이브리드 앱)', '미란다(Flutter 앱)'],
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
