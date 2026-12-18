# v-code

교실용 정적 웹앱 두 개가 들어 있는 저장소. 빌드 도구·패키지 매니저·테스트 러너 없음.

## 구성

| 경로 | 앱 | 핵심 |
|---|---|---|
| `index.html`, `css/`, `js/` | 우리반 공유 보드 (자료·링크 공유 + 타이머 + BGM) | ES 모듈. `js/app.js`가 Firebase v10.12.2를 gstatic CDN에서 동적 import. `js/firebase-config.js`가 `YOUR_` 값이면 localStorage 로컬 모드 |
| `tech-self-study/` | 기술 자율 학습 앱 (중학교 기술 T1~T8) | `index.html` + `units.js`가 수정용 원본, `기술자율학습앱.html`은 배포용 단일 파일 |
| `tech-self-study/apps-script_기술자율학습.gs` | Google Apps Script 서버 | 구글 시트 기록 + Claude API 프록시(`AI_MODEL`). 키는 스크립트 속성에만 저장 |

## 실행

```bash
python3 -m http.server 8000   # http://localhost:8000 (file:// 에서는 모듈 import가 막힘)
```

## 지켜야 할 규칙

- **비밀값 금지**: Firebase 실제 설정값, `ANTHROPIC_API_KEY`, `STUDENT_TOKEN`, `TEACHER_TOKEN`을 커밋하지 않는다. `js/firebase-config.js`는 `YOUR_` 플레이스홀더 상태로 둔다.
- **단일 파일 동기화**: `tech-self-study/index.html` 또는 `units.js`를 고치면 `기술자율학습앱.html`도 같이 갱신한다(`<script src="units.js"></script>`를 `units.js` 내용으로 치환한 결과와 같아야 함).
- **Firestore 제약**: 문서 1MB 한도 때문에 업로드 파일은 base64 700KB 이하. 보안 규칙을 바꾸면 `README.md`의 규칙 예시도 같이 고친다.
- **Apps Script**: 코드 수정 후 "새 버전"으로 재배포해야 반영된다는 점을 변경 설명에 적는다.
- 사용자(교사)용 문서와 UI 문구는 한국어로 쓴다.

## 작업 방식

- 요청 범위만 고친다. 관련 없는 리팩터링·포맷 변경·의존성 추가를 하지 않는다.
- 확실하지 않으면 추측해서 구현하지 말고 가정과 질문을 먼저 말한다.
- 완료라고 말하기 전에 로컬 서버로 띄워 실제 동작(콘솔 에러 포함)을 확인한다. 확인하지 못했으면 그렇다고 적는다.
- Firebase, pdf.js, Apps Script, Claude API처럼 외부 라이브러리·API를 다룰 때는 기억에 의존하지 말고 Context7 MCP(`resolve-library-id` → `query-docs`)로 최신 문서를 확인한다.
- 큰 기능은 Superpowers의 흐름(brainstorming → writing-plans → 구현 → verification-before-completion)을 따른다.
