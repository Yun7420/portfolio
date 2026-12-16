import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '../../utils'

/** 코드 블록 — 주석 줄만 흐리게. 라이브러리 없이 */
export function CodeBlock({ source, title, lang }: { source: string; title: string; lang: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* 클립보드 권한 없음 → 아무것도 안 함 */
    }
  }
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-code">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1" aria-hidden>
            <i className="size-2.5 rounded-full bg-line-strong" />
            <i className="size-2.5 rounded-full bg-line-strong" />
            <i className="size-2.5 rounded-full bg-brand/70" />
          </span>
          <span className="truncate text-xs text-muted">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-subtle uppercase">{lang}</span>
          <button onClick={copy} aria-label="코드 복사" className="rounded p-1 text-subtle hover:bg-surface-2 hover:text-fg">
            {copied ? <Check size={14} className="text-brand" /> : <Copy size={14} />}
          </button>
        </div>
      </div>
      <pre className="code-plain overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.7]">
        <code>
          {source.split('\n').map((line, i) => {
            const t = line.trimStart()
            const comment = t.startsWith('//') || t.startsWith('/*') || t.startsWith('*') || t.startsWith('#')
            return (
              <span key={i} className={cn('block', comment ? 'text-subtle' : 'text-fg')}>
                {line || ' '}
              </span>
            )
          })}
        </code>
      </pre>
    </div>
  )
}
