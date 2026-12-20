// WaitSupport gate email sheet receiver.
// Paste this whole file into Extensions > Apps Script in the
// Google Sheet, then deploy as a web app. See
// GOOGLE-SHEET-SETUP.txt for the steps.
//
// Columns created in the first sheet:
// Email | Consent | Source | Page URL | Submitted at | Times seen
//
// Dedupe: one row per email + source. A repeat submit does not
// add a row, it updates Submitted at and adds 1 to Times seen,
// and returns status "duplicate". A new row returns "added".
//
// Optional shared secret: set SHARED_SECRET below to a long
// random value AND set the same value in Vercel as
// GOOGLE_SHEET_WEBHOOK_SECRET. Leave both empty to skip.

var SHARED_SECRET = "";

var HEADERS = ["Email", "Consent", "Source", "Page URL", "Submitted at", "Times seen"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents || "{}");

    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return jsonOut({ status: "rejected", reason: "bad_secret" });
    }

    var email = String(data.email || "").trim().toLowerCase();
    var source = String(data.source || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || data.consent !== "yes" || !source) {
      return jsonOut({ status: "rejected", reason: "invalid" });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    ensureHeaders(sheet);

    var submittedAt = data.submittedAt ? new Date(data.submittedAt) : new Date();
    var lastRow = sheet.getLastRow();
    var values = lastRow > 1
      ? sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues()
      : [];

    for (var i = 0; i < values.length; i++) {
      var rowEmail = String(values[i][0] || "").trim().toLowerCase();
      var rowSource = String(values[i][2] || "").trim().toLowerCase();
      if (rowEmail === email && rowSource === source) {
        var row = i + 2;
        sheet.getRange(row, 5).setValue(submittedAt);
        sheet.getRange(row, 6).setValue((Number(values[i][5]) || 1) + 1);
        return jsonOut({ status: "duplicate" });
      }
    }

    sheet.appendRow([
      email,
      "yes",
      source,
      String(data.pageUrl || ""),
      submittedAt,
      1,
    ]);
    return jsonOut({ status: "added" });
  } catch (err) {
    return jsonOut({ status: "error", reason: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
