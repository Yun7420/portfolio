import { useEffect } from 'react'
import { cases } from '../data'

/** 주소의 id → 사례와 순번, 다음 사례. 들어오면 맨 위로, 탭 제목도 사례 제목으로 */
export function useCase(id: string) {
  const index = cases.findIndex((c) => c.id === id)
  const c = index >= 0 ? cases[index] : undefined

  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (c) document.title = `${c.title} · 한상윤`
    return () => {
      document.title = '한상윤 · Frontend Portfolio'
    }
  }, [c])

  return { c, index, next: cases[(index + 1) % cases.length] }
}
