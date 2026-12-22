/**
 * Raffia Legacy newsletter subscriber receiver.
 *
 * Deploy as a Google Apps Script Web App:
 * - Execute as: Me
 * - Who has access: Anyone
 * - Set SCRIPT_SECRET in Project Settings > Script Properties.
 *
 * The secret is checked before the spreadsheet is modified.
 */
const SPREADSHEET_ID = "1yhmwv2my8ZpDwrVRRUFKqS4Wf1RJL_Jq8Vm44Gp7Rh8";
const SHEET_NAME = "Subscribers";
const HEADERS = [
  "Date Subscribed",
  "Email Address",
  "Consent",
  "Source",
  "Brevo Status",
  "Last Updated"
];

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const expectedSecret = PropertiesService.getScriptProperties().getProperty("SCRIPT_SECRET");
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const email = String(payload.email || "").trim().toLowerCase();
    const consent = payload.consent === true;
    const source = String(payload.source || "website").slice(0, 80);
    const brevoStatus = String(payload.brevoStatus || "unknown").slice(0, 40);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !consent) {
      return jsonResponse({ ok: false, error: "Invalid subscriber data" });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      let sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);

      if (sheet.getLastRow() === 0) {
        sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
        sheet.setFrozenRows(1);
      }

      const lastRow = sheet.getLastRow();
      let existingRow = 0;
      if (lastRow > 1) {
        const emails = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
        const matchIndex = emails.findIndex(row => String(row[0]).trim().toLowerCase() === email);
        if (matchIndex !== -1) existingRow = matchIndex + 2;
      }

      const now = new Date();
      const subscribedAt = payload.subscribedAt ? new Date(payload.subscribedAt) : now;
      const row = [subscribedAt, email, "Yes", source, brevoStatus, now];

      if (existingRow) {
        const previousDate = sheet.getRange(existingRow, 1).getValue();
        row[0] = previousDate || subscribedAt;
        sheet.getRange(existingRow, 1, 1, HEADERS.length).setValues([row]);
      } else {
        sheet.appendRow(row);
      }

      sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), 1).setNumberFormat("yyyy-mm-dd hh:mm");
      sheet.getRange(2, 6, Math.max(sheet.getLastRow() - 1, 1), 1).setNumberFormat("yyyy-mm-dd hh:mm");
      return jsonResponse({ ok: true, updated: Boolean(existingRow) });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error("Newsletter sheet receiver error:", error);
    return jsonResponse({ ok: false, error: "Unable to update subscriber sheet" });
  }
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
