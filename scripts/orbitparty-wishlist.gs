/**
 * ORBIT PARTY 위시리스트 → 구글 시트 저장 (Google Apps Script 웹 앱)
 * ─────────────────────────────────────────────────────────────
 * 설치
 *  1. 구글 시트를 새로 만든다 (예: "ORBIT PARTY 위시리스트").
 *  2. 시트 메뉴 [확장 프로그램] → [Apps Script] 를 연다.
 *  3. 기본 Code.gs 내용을 모두 지우고 이 파일 내용을 붙여 넣은 뒤 저장한다.
 *  4. 오른쪽 위 [배포] → [새 배포] → 유형 선택(톱니) → [웹 앱]
 *       - 다음 사용자 인증 정보로 실행: 나
 *       - 액세스 권한이 있는 사용자: 모든 사용자
 *     [배포] → 권한 승인 → 나오는 "웹 앱 URL"(https://script.google.com/macros/s/…/exec)을 복사한다.
 *  5. 그 URL을 사이트의 orbitparty/data.js → wishlist.endpoint 에 넣는다.
 *
 * 코드를 고친 뒤에는 [배포] → [배포 관리] → 연필 → 버전 "새 버전" 으로 다시 배포해야 반영된다
 * (URL은 그대로 유지됨).
 *
 * 시트 열: 등록 시각 | 이메일 | 동의 | 게임 | 언어
 * 같은 이메일은 한 번만 저장한다(대소문자 무시).
 */

var SHEET_NAME = "wishlist";
var HEADER = ["등록 시각", "이메일", "개인정보 동의", "게임", "언어"];
var ALLOWED_GAMES = ["orbitparty"];

function doPost(e) {
  var p = (e && e.parameter) || {};

  // 스팸 봇 방지용 숨김 입력란이 채워져 있으면 저장하지 않고 성공처럼 응답
  if (p.company) return json_({ ok: true });

  var email = String(p.email || "").trim().toLowerCase();
  // 형식 검사 + 시트 수식으로 해석될 수 있는 시작 문자(= + - @) 차단
  if (email.length > 254 || !/^[^\s@=+\-][^\s@]*@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json_({ ok: false, error: "invalid_email" });
  }
  if (p.consent !== "yes") return json_({ ok: false, error: "no_consent" });

  var game = ALLOWED_GAMES.indexOf(p.game) >= 0 ? p.game : "unknown";
  var lang = p.lang === "ko" || p.lang === "en" ? p.lang : "";

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var last = sheet.getLastRow();
    if (last > 1) {
      var found = sheet.getRange(2, 2, last - 1, 1)
        .createTextFinder(email).matchEntireCell(true).matchCase(false).findNext();
      if (found) return json_({ ok: true, duplicate: true });
    }
    sheet.appendRow([new Date(), email, "동의", game, lang]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// 브라우저로 URL을 열었을 때 동작 확인용
function doGet() {
  return json_({ ok: true, service: "orbitparty-wishlist" });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADER);
    sheet.setFrozenRows(1);
    sheet.getRange("B:B").setNumberFormat("@"); // 이메일 열은 항상 텍스트
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
