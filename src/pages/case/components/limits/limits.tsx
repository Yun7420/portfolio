/** 한계 — 노란 점으로 결과와 구분 */
export function Limits({ limits }: { limits: string[] }) {
  return (
    <ul className="max-w-[66ch] space-y-4">
      {limits.map((l) => (
        <li key={l} className="flex gap-3 text-[15.5px] leading-[1.8] text-fg/85">
          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-warn" />
          {l}
        </li>
      ))}
    </ul>
  )
}
