import { profile } from '../data/profile'

export function Intro() {
  return (
    <section className="pt-16 pb-20 sm:pt-24 sm:pb-24">
      <img src="/profile.jpg" alt="" width={72} height={72} className="size-[72px] rounded-full object-cover" />
      <h1 className="mt-6 text-[38px] font-bold tracking-[-0.02em] sm:text-[44px]">{profile.name}</h1>
      <p className="mt-2 text-[17px] text-ink-3">{profile.role}</p>
      <div className="mt-10 space-y-5">
        <p className="text-[19px] leading-[1.7] font-medium text-ink sm:text-[20px]">{profile.intro[0]}</p>
        {profile.intro.slice(1).map((p) => (
          <p key={p} className="text-[16px] leading-[1.85] text-ink-2">
            {p}
          </p>
        ))}
      </div>
      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="link" href={profile.blog} target="_blank" rel="noreferrer">기술 블로그</a>
      </p>
    </section>
  )
}
