/** 위쪽 메뉴 = 페이지를 읽는 순서 */
export const navItems = [
  { id: 'work', label: '사례' },
  { id: 'experience', label: '경험' },
  { id: 'about', label: '일하는 방식' },
  { id: 'contact', label: '연락' },
] as const

export const sectionIds = navItems.map((n) => n.id)
