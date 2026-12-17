import type { Note } from './types'
import flow from './code/ota-update.1.txt?raw'
import workflow from './code/ota-update.2.txt?raw'
import service from './code/ota-update.3.txt?raw'
import compare from './code/ota-update.4.txt?raw'

export const otaUpdate: Note = {
  id: 'ota-update',
  project: '미란다',
  title: 'OTA 배포 — 태그 push 한 번에 APK 빌드 · 업로드, 앱은 세션당 1회 비교해 안에서 설치',
  oneLine: '스토어 밖 Android 현장 앱. GitHub Actions가 APK · AAB · version.json을 빌드해 Drive의 고정 파일 ID에 내용만 교체(주소 유지), 앱은 로그인 · 홈 진입 때 한 번 비교해 모달 → 스트리밍 다운로드 → 설치 화면.',
  period: '2026.04 – 2026.11',
  problem: [
    '스토어 밖 태블릿에 배포하는 Android 앱이라 버전을 올릴 때마다 기기마다 APK를 손으로 깔아야 했다. 스토어 심사를 기다릴 수도 없는 현장 앱.',
    'Drive에 새 파일로 올리면 파일 ID(= 다운로드 주소)가 바뀌어 이미 배포된 앱이 아는 주소가 깨진다.',
  ],
  options: [
    { name: '스토어 등록', summary: '심사 대기. 기기 관리도 어렵다.' },
    { name: 'MDM 솔루션', summary: '비용. 소수 기기엔 과하다.' },
    { name: '자체 OTA — version.json + APK를 Drive에, 앱이 비교·설치', summary: '이미 쓰는 Drive와 Actions로. 파일 ID를 유지해 주소 고정.', chosen: true },
  ],
  steps: [
    'v1.3.17 같은 태그를 main 커밋에 push → Actions 시작. main 조상이 아니면 중단(다른 브랜치 APK가 전 기기에 깔리는 사고 방지). 같은 태그 중복 실행은 concurrency로 취소.',
    '태그에서 버전과 릴리스 노트(태그 메시지 첫 줄)를 뽑아 --build-name으로 APK(OTA용) · AAB(스토어용) 빌드.',
    'version.json = { version, release_note, apk_url } 생성. apk_url은 고정 주소.',
    'Drive API PATCH upload … ?uploadType=media로 APK 파일과 version.json 파일의 내용만 교체. 파일 ID = 다운로드 주소가 그대로. GitHub Release에도 첨부해 이력 보관.',
    '앱: 세션당 1회. 로그인 화면(토큰 없음) 또는 홈(토큰으로 바로 진입)에서 확인. 화면 이동마다 확인하지 않아 접종 진행 중엔 안 뜬다. 로그아웃하면 다시 확인. 로그인이 막힌 구버전 기기도 로그인 화면에서 받을 수 있다.',
    'version.json을 받아(10초 타임아웃) 현재 버전과 비교(+빌드번호 · -접미사 떼고 숫자 단위) → 낮으면 상태를 secure storage에 저장(모달을 닫아도 설정 화면에서 수동 업데이트) → 모달.',
    '[업데이트] → 「출처를 알 수 없는 앱 설치」 권한 확인 → 스트리밍으로 받아 파일에 쓰며 진행률 표시 → Android 설치 화면.',
    '검증: 테스트 폴더로 테스트 버전 여러 번 배포 후 운영 폴더로 전환.',
  ],
  blocks: [
    { title: '흐름 — 태그 push → Drive → 태블릿', lang: 'text', source: flow, note: '앱은 version.json 주소 하나만 안다.' },
    { title: 'release.yml — main 확인 · 빌드 · 내용만 교체', lang: 'text', source: workflow, note: '파일 ID · 다운로드 주소 · 서비스 계정 키는 전부 secrets.' },
    { title: 'update_service.dart — 세션당 1회 · 권한 · 스트리밍', lang: 'text', source: service, note: '모달을 닫아도 설정 화면에서 수동 업데이트할 수 있게 상태를 저장한다.' },
    { title: '버전 비교 — 문자열이 아니라 숫자 단위로', lang: 'text', source: compare, note: '"1.3.10" 과 "1.3.9" 는 문자열 비교면 반대다.' },
  ],
  points: [
    '파일 ID 유지가 핵심. 새 파일 업로드가 아니라 같은 파일의 내용 교체. 그래서 apk_url이 매 릴리스 같은 주소다.',
    'main에 있는 커밋만 배포. 태그는 아무 커밋에나 달 수 있어서, 워크플로가 조상 관계를 확인한다.',
    '세션당 1회 + 상태 저장. 현장에서 업무를 끊지 않으면서 언제든 설정에서 받을 수 있다.',
    '스트리밍 다운로드. 수십 MB APK를 메모리에 다 올리지 않고 진행률을 보여 준다.',
  ],
  limits: [
    '앱의 [업데이트] 1번 + Android 시스템 설치 확인 1번(OS가 강제). 처음엔 설치 권한 허용도 필요하다.',
    '내용 교체 방식이라 Drive에는 항상 최신 APK 한 개만 있다. 이전 버전으로 되돌리려면 GitHub Release의 옛 APK를 다시 올려야 한다. 버전별 업로드로 바꾸면 롤백이 쉬워진다(개선 계획).',
    'APK 서명·해시를 앱이 검증하지 않고 OS의 서명 일치 검사에 의존한다.',
    '같은 파일을 교체하는 순간 내려받던 기기는 중간에 파일이 바뀔 수 있다(드물지만).',
    'http 스트리밍 전환과 공용 다이얼로그 정리는 동료 작업.',
  ],
  questions: [
    { q: 'Drive 링크가 바뀌는 문제는 어떻게 풀었나?', a: '새 파일로 올리면 ID가 바뀌어 배포된 앱이 아는 주소가 깨진다. Drive API로 같은 파일 ID에 내용만 교체해 주소를 고정했다. 앱은 version.json 주소 하나만 알면 된다.' },
    { q: '왜 세션당 1번인가?', a: '접종 중 화면에 업데이트 모달이 뜨면 업무가 끊긴다. 로그인 · 홈 진입 때 한 번만, 닫아도 설정에서 언제든 받을 수 있게 상태를 저장했다. 로그인이 막힌 구버전 기기도 받도록 로그인 화면에서도 확인한다.' },
    { q: '버전 비교를 왜 직접 짰나?', a: '"1.3.10"과 "1.3.9"는 문자열로 비교하면 반대로 나온다. +빌드번호 · -접미사를 떼고 숫자 배열로 비교한다.' },
    { q: 'iOS는?', a: '정책상 스토어 밖 설치가 안 된다. Platform.isAndroid가 아니면 확인 자체를 하지 않는다.' },
  ],
  related: ['usage-pipeline'],
}
