import { AboutSection } from './about'
import { ContactSection } from './contact'
import { ExperienceSection } from './experience'
import { HeroSection } from './hero'
import { ProjectsSection } from './projects'
import { WorkSection } from './work'

/** 한 페이지 포트폴리오 — 섹션을 읽는 순서대로 배치만 한다 (위쪽 메뉴 순서와 같다) */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ProjectsSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </>
  )
}
