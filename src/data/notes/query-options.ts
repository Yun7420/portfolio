import type { Note } from './types'
import options from './code/query-options.1.txt?raw'
import invalidate from './code/query-options.2.txt?raw'

export const queryOptions: Note = {
  id: 'query-options',
  project: 'VD-IMS',
  title: 'React Query 옵션 정리와 쿼리 무효화',
  oneLine: '탭 복귀 재조회를 막고, 페이지를 넘길 때 이전 목록을 유지하고, 요청 처리 뒤에는 관련 쿼리를 다시 받는다.',
  period: '2024.06 – 2024.10',
  problem: [
    '탭을 다녀오면 다시 조회하고, 페이지를 넘기면 목록이 비었다 채워지며 깜빡이고, 상세는 id 없이도 요청이 나갔다.',
    '요청을 처리한 뒤 화면이 낡은 데이터를 보여 주는 경우가 있었다.',
  ],
  steps: [
    '목록 쿼리는 staleTime 30초, refetchOnWindowFocus 끄기, refetchOnReconnect 켜기, keepPreviousData로 페이지 전환 중 이전 목록 유지, retry 1.',
    '상세 쿼리는 enabled로 유효한 id가 있을 때만 요청.',
    '요청 처리 모달은 onSettled에서 성공·실패 상관없이 관련 쿼리를 무효화한다. 실패(이미 처리됨 등)여도 화면이 낡은 것이기 때문.',
  ],
  blocks: [
    { title: '목록 · 상세 useQuery 옵션', lang: 'ts', source: options, note: 'React Query v3 문법. v5면 keepPreviousData는 placeholderData: keepPreviousData, cacheTime은 gcTime.' },
    { title: '요청 처리 뒤 쿼리 무효화', lang: 'ts', source: invalidate, note: 'onSuccess가 아니라 onSettled. 실패해도 서버 상태가 바뀌었을 수 있다.' },
  ],
  points: [
    'staleTime은 「얼마나 오래 신선한가」, refetchOnWindowFocus는 「언제 다시 확인하나」다. 자주 바뀌는 데이터라도 탭 복귀마다 받을 필요는 없다.',
    'keepPreviousData는 페이지네이션 UX의 핵심이다. 새 데이터가 올 때까지 이전 목록을 유지하면 깜빡임이 없다.',
    '무효화는 onSettled에서. 실패 응답도 「서버 상태가 내가 아는 것과 다르다」는 신호다.',
  ],
  limits: [
    '옵션은 화면별로 두었고 전역 기본값으로 올리지 않았다.',
    'v3 문법이다. 이전 목록 유지와 캐시 보관 시간의 옵션 이름이 v5에서 바뀌었다.',
    '검증은 탭 복귀 시 요청 없음, 페이지 넘김 때 이전 목록이 남은 채 교체되는 것을 눈으로 확인한 것.',
  ],
  questions: [
    { q: 'onSuccess가 아니라 onSettled에서 무효화하는 이유는?', a: '실패(이미 처리됨 등)여도 화면이 낡은 것이다. 성공이든 실패든 서버 상태가 바뀌었을 가능성이 있으면 다시 받는 게 맞다.' },
  ],
  related: ['input-vs-query', 'rerender-scope'],
  authorship: '목록·상세 옵션 정리와 요청 처리 모달의 무효화는 본인. 다른 화면(계정 수정·일지)의 무효화는 동료 커밋이라 본인 근거로 쓰지 않는다.',
}
