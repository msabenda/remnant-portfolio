/**
 * Portfolio contact form → Google Sheet.
 *
 * Setup (see README.md in this folder):
 * 1. Create a Google Sheet, then Extensions → Apps Script, and paste this file.
 * 2. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 * 3. Copy the web app URL (ends in /exec) into the CONTACT_ENDPOINT repository variable.
 */

const SHEET_NAME = 'Messages';
const HEADERS = ['Received', 'Name', 'Email', 'Organization', 'Topic', 'Message', 'Page', 'Status'];
// Send yourself an email for every new message. Set to false to only log to the sheet.
const NOTIFY_BY_EMAIL = true;
const LIMITS = { name: 80, email: 160, organization: 120, intent: 40, message: 3000, page: 200 };

function doPost(e) {
  try {
    const data = parse_(e);
    if (data.website) return json_({ ok: true }); // honeypot: pretend success for bots

    const clean = {};
    Object.keys(LIMITS).forEach(key => { clean[key] = String(data[key] || '').trim().slice(0, LIMITS[key]); });

    if (clean.name.length < 2) return json_({ ok: false, error: 'Please enter your name.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) return json_({ ok: false, error: 'Please enter a valid email.' });
    if (clean.message.length < 20) return json_({ ok: false, error: 'Please write a little more (20+ characters).' });

    // Simple flood control: one message per email address per minute.
    const cache = CacheService.getScriptCache();
    const key = 'c:' + Utilities.base64EncodeWebSafe(clean.email.toLowerCase()).slice(0, 200);
    if (cache.get(key)) return json_({ ok: false, error: 'You just sent a message. Please wait a minute.' });
    cache.put(key, '1', 60);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = sheet_();
      sheet.appendRow([new Date(), clean.name, clean.email, clean.organization, clean.intent, clean.message, clean.page, 'New'].map(safe_));
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_BY_EMAIL) notify_(clean);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Server error. Please try email instead.' });
  }
}

// Lets you open the /exec URL in a browser to check the deployment is live.
function doGet() {
  return json_({ ok: true, service: 'portfolio-contact' });
}

function parse_(e) {
  if (!e || !e.postData || !e.postData.contents) return (e && e.parameter) || {};
  try { return JSON.parse(e.postData.contents); } catch (_) { return e.parameter || {}; }
}

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

// Stops "formula injection": a value like =HYPERLINK(...) is stored as text, not run.
function safe_(value) {
  return typeof value === 'string' && /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function notify_(m) {
  const to = Session.getEffectiveUser().getEmail();
  if (!to) return;
  MailApp.sendEmail({
    to: to,
    replyTo: m.email,
    subject: 'Portfolio message · ' + (m.intent || 'Inquiry') + ' · ' + m.name,
    body: [m.message, '', '— ' + m.name, m.organization, m.email, '', 'From: ' + m.page].filter(Boolean).join('\n'),
  });
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
