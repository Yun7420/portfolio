import type { CaseStudy } from '../../data'
import { Drawer } from '@/shared'

/** 측정 조건 패널 — 숫자 옆에 근거를 바로 열어 볼 수 있게 */
export function EvidenceDrawer({ c, open, onClose }: { c: CaseStudy; open: boolean; onClose: () => void }) {
  return (
    <Drawer open={open} onClose={onClose} title="측정 조건">
      <p className="text-[14px] text-muted">「{c.title}」의 숫자를 이 조건으로 쟀습니다.</p>
      <ol className="mt-5 space-y-4">
        {c.conditions.map((cond, i) => (
          <li key={cond} className="flex gap-3 text-[14px] leading-relaxed">
            <span className="num font-mono text-xs text-brand">{String(i + 1).padStart(2, '0')}</span>
            <span>{cond}</span>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-xs leading-relaxed text-subtle">예상치나 목표치를 결과처럼 쓰지 않았습니다. 비교는 같은 조건·같은 길이의 구간끼리만 했습니다.</p>
    </Drawer>
  )
}
