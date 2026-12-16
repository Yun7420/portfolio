# 한상윤 · Frontend Portfolio

프론트엔드 개발자 한상윤의 포트폴리오입니다. 지금은 뼈대(header · content · footer)만 있고, 내용을 하나씩 채워 가는 중입니다.

## 원칙

- **숫자는 실제 측정값만**, 도구·기간·표본과 함께 적습니다.
- **회사 코드를 옮기지 않습니다.**
- 도메인·API 주소·측정 ID·서버/설정 정보·개인정보는 넣지 않습니다. `npm run build` 가 빌드 전후로 [`scripts/check-public.mjs`](scripts/check-public.mjs) 를 실행해 걸리면 빌드를 멈춥니다.

## 기술 스택

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · lucide-react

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
├── app/
│   ├── app.tsx        header · content · footer 배치
│   ├── header.tsx
│   ├── footer.tsx
│   ├── site.ts        이름
│   └── use-theme.ts   라이트/다크
└── styles/index.css   색 토큰
```

폴더 규칙은 내용이 늘어나면 그때 정합니다. 파일 이름은 kebab-case.
