/**
 * Google Apps Script — Web App لاستقبال بيانات الفورم وحفظها في Google Sheet.
 *
 * الإعداد (على حساب العميل نفسه حفاظاً على خصوصية المرضى):
 * 1. أنشئ Google Sheet جديد.
 * 2. Extensions > Apps Script والصق هذا الكود.
 * 3. عدّل NOTIFY_EMAIL لبريد العميل (أو اتركه فارغاً لإيقاف الإشعار).
 * 4. Deploy > New deployment > Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. انسخ رابط الويب أب وضعه في NEXT_PUBLIC_SHEETS_WEBHOOK_URL في ملف .env.local
 */

var NOTIFY_EMAIL = ""; // مثال: "leads@erc.med.sa" — اتركه فارغاً لإيقاف الإشعار

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents);

    // إنشاء صف العناوين إن لم يوجد
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "التاريخ",
        "الاسم",
        "رقم الجوال",
        "المصدر (source)",
        "الوسيط (medium)",
        "الحملة (campaign)",
        "term",
        "content",
        "رابط الدخول",
        "المصدر المحيل (referrer)",
      ]);
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      "'" + (data.phone || ""),
      data.utm_source || "",
      data.utm_medium || "",
      data.utm_campaign || "",
      data.utm_term || "",
      data.utm_content || "",
      data.landing_url || "",
      data.referrer || "",
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "عميل جديد — عيادات إرادة",
        body:
          "الاسم: " + (data.name || "") + "\n" +
          "رقم الجوال: " + (data.phone || "") + "\n" +
          "المصدر: " + (data.utm_source || "غير معروف") + "\n" +
          "الحملة: " + (data.utm_campaign || "-") + "\n",
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
