import { AboutSection } from './about'
import { ContactSection } from './contact'
import { ExperienceSection } from './experience'
import { HeroSection } from './hero'
import { ProjectsSection } from './projects'
import { WorkSection } from './work'

/** 한 페이지 포트폴리오 — 한 칸짜리 글 폭, 섹션은 읽는 순서대로 (위쪽 메뉴 순서와 같다) */
export function HomePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-16 px-5 pb-24 sm:px-8">
      <HeroSection />
      <WorkSection />
      <ProjectsSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </div>
  )
}
