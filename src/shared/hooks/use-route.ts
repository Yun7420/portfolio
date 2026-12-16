import { useSyncExternalStore } from 'react'

// 정적 호스팅에서도 새로고침·공유가 되도록 #/case/rum 형태만 쓴다

export type Route = { name: 'home'; section?: string } | { name: 'case'; id: string }

function parse(hash: string): Route {
  const path = hash.replace(/^#\/?/, '')
  const [head, id] = path.split('/')
  if (head === 'case' && id) return { name: 'case', id }
  return { name: 'home', section: head || undefined }
}

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '')
  return parse(hash)
}

export const hrefCase = (id: string) => `#/case/${id}`
export const hrefSection = (id: string) => `#/${id}`
