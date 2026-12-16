# 한상윤 · 포트폴리오

프론트엔드 개발자 한상윤의 포트폴리오. 이력서와 측정 기록을 바탕으로 직접 만들었습니다.

## 원칙

- 숫자는 실제 측정값만, 도구·기간·표본과 함께 적습니다.
- 회사 코드는 옮기지 않습니다. 사례의 코드 조각은 같은 패턴을 설명하려고 새로 쓴 예시입니다.
- 도메인·API 주소·측정 ID·기관명·서버 정보·개인정보는 넣지 않습니다. `pnpm build` 가 빌드 전후로 [`scripts/check-public.mjs`](scripts/check-public.mjs) 를 실행해 걸리면 멈춥니다.

## 실행

```bash
pnpm install
pnpm dev
pnpm build
```

## 구조

```
src/
├── main.tsx
├── app.tsx          header · 본문(홈 또는 사례) · footer, 해시 라우팅(#/case/<id>)
├── case-page.tsx    사례 한 편
├── ui.tsx           Section · Dash · Dated
├── sections/        intro · cases · projects · experience · about · contact
├── data/            profile · projects · career · about · cases/
└── index.css        색·글꼴 토큰
```

React 19 · TypeScript · Vite · Tailwind CSS 4 · pnpm
