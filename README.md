# 하양이 · 가톨릭대 유학생 도우미 사이트 — 설정·배포 가이드

링크만 있으면 누구나 로그인 없이 쓰는 독립 웹사이트예요.

- **하양이에게 묻기**: 버튼형 학교생활 안내 + 자유 질문 AI 답변(가이드에 없는 질문은 기록)
- **유학생 라운지**: 실시간 채팅, 읽는 사람 언어로 자동 번역(7개 언어), 음성 입력

| 파일 | 역할 |
|---|---|
| `index.html` | 사이트 본체 (질문 목록·화면·기능 전부) |
| `config.js` | 내 Firebase 프로젝트 값을 넣는 곳 — **여기만 고치면 돼요** |
| `firestore.rules` | 데이터 보안 규칙 (Firebase 콘솔에 붙여 넣기) |
| `firebase.json` | Firebase Hosting으로 배포할 때만 사용 |

쓰는 서비스는 모두 **무료 등급**이고 신용카드가 필요 없어요. 필요한 건 PC와 Google 계정, 30분 정도예요.

---

## 1. Firebase 프로젝트 만들기
1. https://console.firebase.google.com 접속 → **프로젝트 추가**
2. 이름 입력(예: `cuk-hayangi`) → Google 애널리틱스는 꺼도 돼요 → 만들기
3. 요금제는 기본값인 **Spark(무료)** 그대로 두세요. (결제 계정을 연결하면 Gemini 무료 등급이 사라져요)

## 2. 웹 앱 등록 → `config.js` 채우기
1. 프로젝트 개요 화면에서 **웹 아이콘 `</>`** 클릭 → 앱 닉네임 입력 → 앱 등록
2. 화면에 나오는 `firebaseConfig = { apiKey: ..., authDomain: ..., ... }` 값을 복사
3. `config.js`를 메모장이나 VS Code로 열어 `firebase: { ... }` 안의 "여기에 …" 6개를 그 값으로 바꾸고 저장

## 3. 익명 로그인 켜기 (누구나 접속하게)
**Authentication → 시작하기 → 로그인 방법(Sign-in method) → 익명(Anonymous) → 사용 설정 → 저장**

## 4. Firestore(채팅 저장소) 만들기
1. **Firestore Database → 데이터베이스 만들기**
2. 위치: `asia-northeast3 (서울)` 추천 → **프로덕션 모드**로 시작
3. 만들어지면 **규칙(Rules)** 탭 → 기존 내용을 지우고 `firestore.rules` 파일 내용을 전부 붙여 넣기 → **게시**

## 5. AI Logic(Gemini) 켜기 — 번역과 하양이 답변
1. 왼쪽 메뉴 **AI 서비스(AI Services) → AI Logic → 시작하기**
2. API 제공자로 **Gemini Developer API**(무료 시작) 선택 → 안내대로 진행
3. 쓸 수 있는 모델 이름을 확인하고, `config.js`의 `model` 값과 다르면 바꿔 주세요.

## 6. 사이트 올리기 (Netlify, 가장 쉬운 방법)
1. https://app.netlify.com 에 무료 가입(Google 계정 가능)
2. **Add new site → Deploy manually**(또는 https://app.netlify.com/drop) 화면에
   이 폴더(`cuk-hayangi-site`)를 통째로 끌어다 놓기
3. `https://무작위이름.netlify.app` 주소가 생겨요. **Site configuration → Change site name**에서
   `cuk-hayangi` 처럼 바꿀 수 있어요.
4. Firebase 콘솔 **Authentication → 설정(Settings) → 승인된 도메인**에 그 주소(`cuk-hayangi.netlify.app`)를 추가

> 나중에 파일을 고쳤다면 Netlify의 **Deploys** 탭에 폴더를 다시 끌어다 놓으면 바로 바뀌어요.

## 7. App Check 켜기 (강력 추천 — 남이 내 AI 사용량을 쓰지 못하게)
1. https://www.google.com/recaptcha/admin/create 에서 새 사이트 등록
   - 유형: **점수 기반(v3)** / 도메인: 6단계 주소(예: `cuk-hayangi.netlify.app`)
   - **사이트 키**와 **비밀 키**가 나와요
2. Firebase 콘솔 **App Check → 앱 → 웹 앱 → reCAPTCHA** 선택 → **비밀 키** 입력 → 저장
3. `config.js`의 `recaptchaSiteKey: ""` 안에 **사이트 키** 입력 → 6단계처럼 다시 배포
4. App Check의 **API** 탭에서 *Firebase AI Logic*과 *Cloud Firestore*를 **적용(Enforce)**
   - 적용 직후 몇 분은 오류가 날 수 있어요. 사이트가 잘 되는지 확인하고 적용하세요.

## 8. 시연 전 체크리스트
- [ ] 폰 2대로 같은 주소 접속 → 라운지에서 서로 다른 언어 선택 → 메시지가 번역돼 보이는지
- [ ] "접속 중" 목록과 "입력 중…"이 뜨는지
- [ ] 마이크 버튼으로 말하기 (안드로이드 크롬, 아이폰 사파리에서 지원 / 파이어폭스는 버튼이 숨겨져요)
- [ ] 하양이에게 버튼 메뉴 + 자유 질문(예: "비자 연장 어디서 해요?")이 되는지

## 9. 운영하면서
- **부적절한 메시지 지우기**: Firestore Database → `lounge` 컬렉션에서 해당 문서 삭제
- **하양이가 못 답한 질문 보기**: Firestore Database → `unanswered` 컬렉션 (백문백답에 추가할 때 참고)
- **사용량 확인**: Firestore의 *사용량(Usage)* 탭, AI Logic의 모니터링. 무료 한도를 넘으면 그날은 잠시 멈춰요.
- **질문 목록 수정**: `index.html`에서 `const N={` 부분이 질문·답변 데이터예요. 같은 형식으로 고치고 다시 배포하면 돼요.

## 문제 해결
| 증상 | 확인할 것 |
|---|---|
| 라운지에 "채팅 서버가 연결되지 않았어요" | `config.js` 값이 제대로 들어갔는지 |
| 라운지에 "연결하지 못했어요" | 3단계 익명 로그인, 4단계 규칙 게시, 6단계 승인된 도메인 |
| 하양이 AI 답변·번역이 안 됨 | 5단계 AI Logic, `model` 이름, 7단계 App Check 키 |
| 원인을 모르겠을 때 | PC 크롬에서 사이트 열고 **F12 → Console** 탭의 한국어 경고 메시지 확인 |

## 다른 배포 방법: Firebase Hosting (명령어 사용)
Node.js가 설치된 PC에서:
```
npm install -g firebase-tools
firebase login
cd cuk-hayangi-site
firebase use --add        (1단계에서 만든 프로젝트 선택)
firebase deploy
```
`https://프로젝트ID.web.app` 주소로 열려요. 이 방법은 `firestore.rules`도 함께 올려 줘요.

## 알아 둘 점
- **하양이 이미지**: 학교 마스코트 사용 지침(학교 관련 목적, 비상업적 사용, 변형 금지)을 지켜야 해요.
  누구나 볼 수 있게 공개하기 전에 학교에 한번 확인받는 걸 추천해요.
- **익명 채팅**: 누구나 들어올 수 있어서, 팀에서 정기적으로 메시지를 확인해 주세요.
- 전화번호·운영시간 같은 학교 정보는 팀 문서 기준이에요. 공개 전에 최신인지 확인해 주세요.
