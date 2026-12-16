import { HeroSection } from './hero'
import { WorkSection } from './work'

/** 한 페이지 포트폴리오 — 섹션을 읽는 순서대로 배치만 한다 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkSection />
    </>
  )
}
