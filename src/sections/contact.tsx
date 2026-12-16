import { profile } from '../data/profile'
import { Section } from '../ui'

export function Contact() {
  return (
    <Section id="contact" title="연락">
      <p className="text-[17px] leading-[1.8] text-ink-2">
        이력서·면접·협업 제안은 메일로 주세요.
      </p>
      <p className="mt-3 text-[20px] font-medium">
        <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="link" href={profile.blog} target="_blank" rel="noreferrer">기술 블로그</a>
        <a className="link" href="https://github.com/Yun7420/agent-dashboard" target="_blank" rel="noreferrer">Agent Dashboard</a>
        <a className="link" href="https://gadomung.kr" target="_blank" rel="noreferrer">가도돼멍</a>
      </p>
    </Section>
  )
}
