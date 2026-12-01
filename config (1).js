/* =========================================================
   하양이 사이트 설정 파일
   README.md 의 순서대로 Firebase 프로젝트를 만든 뒤,
   아래 "여기에 …" 부분을 내 프로젝트 값으로 바꿔 주세요.
   (이 값들은 공개돼도 괜찮은 값이에요. 보안은 firestore.rules 와 App Check가 맡아요.)
   ========================================================= */
window.CUK_CONFIG = {
  // 1) Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성" 의 firebaseConfig 를 그대로 붙여 넣기
  firebase: {
    apiKey: "AIzaSyBT4AfGvBS4ofAueTnf2oFrTSVL3ESI1VQ",
    authDomain: "hayangi-site.firebaseapp.com",
    projectId: "hayangi-site",
    storageBucket: "hayangi-site.firebasestorage.app",
    messagingSenderId: "593055325706",
    appId: "1:593055325706:web:93e1342dbbafb65c5509f3"
  },

  // 2) 번역·하양이 답변에 쓸 Gemini 모델 이름
  //    Firebase 콘솔 → AI Logic 에서 쓸 수 있는 모델을 확인하고, 오류가 나면 다른 이름으로 바꿔 보세요.
  model: "gemini-3.5-flash-lite",

  // 3) App Check 키 — 아무나 내 AI 사용량을 쓰지 못하게 막아 줘요.
  //    Google Cloud "Fraud Defense"(이전 이름 reCAPTCHA Enterprise)에서 만든 웹 키를 넣어 주세요.
  //    비워 두면 App Check 없이 동작해요 (AI 기능은 App Check가 있어야 동작해요).
  recaptchaSiteKey: "6LftxjQuAAAAAET5hF4w_zMdeUwzt1gDKgQAETft",
  recaptchaType: "enterprise",   // Fraud Defense 키면 "enterprise", 예전 reCAPTCHA v3 키면 "v3"

  // 내 컴퓨터(localhost)에서 테스트할 때만 true 로 바꾸세요. 배포할 때는 꼭 false.
  appCheckDebug: false,

  // Firebase 웹 SDK 버전 (보통 그대로 두면 돼요)
  sdkVersion: "13.4.0"
};
