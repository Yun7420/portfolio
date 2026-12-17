import { authReturnFlow } from './auth-return-flow'
import { clsFooter } from './cls-footer'
import { featureFolder } from './feature-folder'
import { i18nLazy } from './i18n-lazy'
import { i18nLocales } from './i18n-locales'
import { inputVsQuery } from './input-vs-query'
import { modalStack } from './modal-stack'
import { nonToken401 } from './non-token-401'
import { queryOptions } from './query-options'
import { rerenderScope } from './rerender-scope'
import { rumWebVitals } from './rum-web-vitals'
import { sentryPii } from './sentry-pii'
import { tokenRefresh } from './token-refresh'
import { usageFromApi } from './usage-from-api'
import { usagePipeline } from './usage-pipeline'
import type { Note } from './types'

export type { CodeBlock, Note } from './types'

/** 표시 순서. 프로젝트별로 묶어서 보여 준다 */
export const notes: Note[] = [
  rumWebVitals,
  clsFooter,
  i18nLazy,
  sentryPii,
  authReturnFlow,
  usagePipeline,
  usageFromApi,
  rerenderScope,
  inputVsQuery,
  queryOptions,
  tokenRefresh,
  nonToken401,
  modalStack,
  i18nLocales,
  featureFolder,
]

export const findNote = (id: string) => notes.find((n) => n.id === id)

/** 사례 id 로 관련 노트 */
export const notesForCase = (caseId: string) => notes.filter((n) => n.cases?.includes(caseId))

/** 프로젝트 이름 순서대로 묶기 */
export function groupNotes() {
  const map = new Map<string, Note[]>()
  for (const n of notes) map.set(n.project, [...(map.get(n.project) ?? []), n])
  return [...map.entries()]
}
