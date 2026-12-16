#!/usr/bin/env node
/**
 * 공개 전 안전 검사 — 회사 내부 정보·키·접속 정보가 포트폴리오에 섞이지 않았는지 본다.
 *   node scripts/check-public.mjs          → src · public · index.html
 *   node scripts/check-public.mjs dist     → 빌드 결과물
 * 걸리면 exit 1. 이력서에 공개된 회사명·서비스명은 허용한다.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const targets = process.argv[2] === 'dist' ? ['dist'] : ['src', 'public', 'index.html', 'README.md']

const rules = [
  // 회사 도메인·저장소·내부 서비스 이름
  { name: '회사 도메인', re: /rtmc[-_.]?(k|v|kr)?\.(com|kr|net|io)|rtmc-kr|realtimemedicheck\.|\.rtmc\b/i },
  { name: '회사 저장소 이름', re: /\bdak[-_][a-z]/i },
  { name: '내부 API 주소', re: /\/api\/[a-z]/i },
  { name: '내부 백엔드 호스트', re: /\bnest\.[a-z-]+\.(com|kr)/i },
  // 측정·분석 ID, 문서 링크
  { name: 'GA 측정 ID', re: /\bG-[A-Z0-9]{8,}\b|\bUA-\d{4,}-\d+\b|\bGTM-[A-Z0-9]{5,}\b/ },
  { name: 'GA 속성 번호', re: /\bp\d{8,}\b/ },
  { name: '사내 문서 링크', re: /docs\.google\.com|datastudio\.google|lookerstudio\.google|analytics\.google\.com|notion\.(so|site)|app\.notion|flow\.team/i },
  // 키·토큰·비밀번호
  { name: '키·토큰 형태', re: /AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|github_pat_|xox[abp]-|sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: '비밀 값 대입', re: /\b(password|passwd|secret|api[_-]?key|access[_-]?token|client[_-]?secret)\b\s*[:=]\s*['"][^'"]{4,}/i },
  // 서버·접속 정보
  { name: 'IP 주소', re: /\b(?:\d{1,3}\.){3}\d{1,3}\b/ },
  { name: '접속 명령·포트', re: /\bssh\s+\S+@|\bscp\s|:22\b|sshpass/i },
  { name: '서버 설정 지시어', re: /\bserver_name\b|\bproxy_pass\b|\bssl_certificate\b|sites-available|sites-enabled/ },
  { name: '환경 변수 파일', re: /\.env(\.[a-z]+)?\b(?!\s*\))/ },
  // 개인정보 (이메일은 본인 공개 주소만)
  { name: '전화번호', re: /\b01[016789]-?\d{3,4}-?\d{4}\b/ },
  { name: '본인 외 이메일', re: /[A-Za-z0-9._%+-]+@(?!gmail\.com)[A-Za-z0-9.-]+\.[a-z]{2,}/ },
  // 회사 내부 식별자 (원문 코드에서 쓰던 이름)
  { name: '내부 식별자', re: /company_id|org_code|LaunchDarkly|__vdims|footer\.shrink|useAxiosWithAuth|tele\/notifications/i },
]

const exts = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.css', '.html', '.json', '.md', '.svg', '.txt', '.map'])
const skip = new Set(['node_modules', '.git'])

function* walk(p) {
  const st = statSync(p, { throwIfNoEntry: false })
  if (!st) return
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) if (!skip.has(name)) yield* walk(join(p, name))
  } else if (exts.has(extname(p)) && !p.endsWith('check-public.mjs')) {
    yield p
  }
}

let hits = 0
let files = 0
for (const t of targets) {
  for (const file of walk(join(root, t))) {
    files++
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        for (const r of rules) {
          const m = line.match(r.re)
          if (m) {
            hits++
            console.log(`✗ [${r.name}] ${relative(root, file)}:${i + 1}  «${m[0]}»`)
          }
        }
      })
  }
}

console.log(hits ? `\n${hits}건 발견 — 공개 전에 확인하세요.` : `✓ ${files}개 파일, 걸린 것 없음 (${targets.join(', ')})`)
process.exit(hits ? 1 : 0)
