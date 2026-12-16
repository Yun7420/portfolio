# 한상윤 · Frontend Portfolio

측정으로 원인을 찾고, 같은 조건에서 전후를 비교하고, 실사용자 데이터로 다시 확인하는 프론트엔드 개발자의 포트폴리오입니다.
위에서 아래로 읽는 한 페이지이고, 대표 사례는 글 한 편처럼 따로 읽을 수 있습니다.

## 화면 구성

| 영역 | 내용 |
| --- | --- |
| 첫 화면 | 한 줄 소개 · 대표 숫자 3개 (누르면 해당 사례로) |
| 대표 사례 | 목차처럼 한 줄씩. 사례 안은 문제 → 선택지 → 적용 → 결과 → 한계 → 자주 받는 질문, 숫자 옆에서 「측정 조건」을 열어 근거를 봅니다 |
| 경험 | 프로젝트 · 경력 · 기술 · 학력 |
| 일하는 방식 · 연락 | 자기소개와 연락처 |

그 밖에: 다크/라이트 테마, 해시 라우팅(`#/case/rum`)으로 사례 링크 공유, 모바일 메뉴, 키보드 탐색.

## 원칙

- **숫자는 실제 측정값만**, 도구·기간·표본과 함께 적습니다. 예상치를 결과처럼 쓰지 않습니다.
- **회사 코드를 옮기지 않습니다.** 사례의 코드 조각은 같은 패턴을 설명하려고 새로 쓴 예시입니다.
- 도메인·API 주소·측정 ID·서버/설정 정보·개인정보는 넣지 않습니다. `npm run build` 가 빌드 전후로 [`scripts/check-public.mjs`](scripts/check-public.mjs) 를 실행해 걸리면 빌드를 멈춥니다.

## 기술 스택

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · lucide-react
차트·코드 블록은 라이브러리 없이 직접 만들었습니다.

## 실행

```bash
npm install
npm run dev            # http://localhost:5173
npm run check:public   # 공개 안전 검사만
npm run build          # 검사 → 타입 검사 → 빌드 → 결과물 검사
```

## 구조

```
src/
├── main.tsx
├── app/                     전체 틀 — 위쪽 메뉴(header) · 바닥글(footer) · 메뉴 목록(nav) · data/(이름)
├── pages/
│   ├── home/
│   │   ├── home-page.tsx    섹션을 읽는 순서대로 배치만
│   │   ├── hero/            hero-section · components/ · data/
│   │   ├── work/            work-section · components/ · data/ (사례 목록)
│   │   ├── experience/      …
│   │   ├── about/           …
│   │   └── contact/         …
│   └── case/
│       ├── case-page.tsx    사례 한 편 — 장(chapter)을 배치만
│       ├── components/      case-header · chapter · options · steps · chart · …
│       ├── hooks/           use-case (id → 사례, 다음 사례, 탭 제목)
│       └── data/            사례 본문 (사례마다 파일 하나)
├── shared/                  두 곳 이상에서 쓰는 코드 (내용은 두지 않음)
│   ├── hooks/               use-theme · use-route · use-active-section
│   ├── ui/                  code-block · drawer
│   └── utils/               cn
└── styles/                  디자인 토큰 (다크 기본, 녹색 아이덴티티)
```

### 폴더 규칙

- **페이지(또는 섹션) 하나 = 폴더 하나.** 진입 파일(`xxx-page.tsx`, `xxx-section.tsx`)은 배치만 하고, 나머지는 아래 폴더에 나눕니다.
  - `components/` 화면 조각 — 컴포넌트마다 폴더 하나
  - `hooks/` 화면이 쓰는 로직
  - `data/` 그 페이지가 보여 줄 내용 (API 응답 자리). 다른 페이지와 겹쳐도 각자 갖는다
- **모든 폴더는 `index.ts` 로 내보냅니다.** 밖에서는 폴더 이름으로만 가져오고, 안쪽 파일 경로를 직접 쓰지 않습니다.
  - `shared/` 도 `shared/index.ts` 하나로 내보내, 어디서든 `import { cn, Drawer } from '@/shared'` 처럼 씁니다.
- **`shared/` 에는 두 곳 이상에서 쓰는 코드만** 둡니다 (ui · hooks · utils). 화면에 보이는 내용은 이메일·링크까지 모두 각 폴더의 `data/` 에 둡니다.
- **경로:** 같은 폴더 안은 상대 경로(`./components`), shared 는 `@/shared` 로 가져옵니다. shared 안에서 서로 쓸 때는 바렐을 거치지 않고 상대 경로로 씁니다 (순환 참조 방지).
- **파일 이름은 kebab-case** (`case-header.tsx`, `use-case.ts`).
- **필요해지면 만듭니다.**
  - 지금은 서버 요청이 없어 `api/` 가 없습니다. 생기면 그 페이지 아래 `api/` 를 둡니다.
  - 여러 컴포넌트가 함께 쓰는 상태가 없어 `store/` 도 없습니다. 생기면 `store/` 를 만들고, `index.ts` 로 내보낸 것만 밖에서 씁니다.

내용을 바꿀 때는 각 폴더의 `data/` 만 고치면 됩니다. 두 곳에 있는 값은 같이 고칩니다.
- 사례의 제목·한 문장·기간: 목록(`pages/home/work/data`)과 본문(`pages/case/data`)
- 이메일·GitHub·블로그 주소: 첫 화면(`pages/home/hero/data`)과 연락(`pages/home/contact/data`)
