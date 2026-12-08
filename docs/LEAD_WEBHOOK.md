# Lead webhook (Google Sheet without a database)

Every contact message, order request and audit email-gate lead is sent to all configured sinks:
the database (`DATABASE_URL`), email (`RESEND_API_KEY` + `CONTACT_NOTIFY_EMAIL`) and the lead
webhook (`LEAD_WEBHOOK_URL`). Any one of them is enough to stop leads being lost. The webhook is the
cheapest: a free Google Apps Script that appends one row per submission to a Google Sheet.

`/admin` shows a "Lead delivery" line with the configured sinks, and a red warning when there are none.

## What is sent

`POST LEAD_WEBHOOK_URL` with `Content-Type: application/json`, 5 s timeout, one attempt.

```json
{
  "type": "contact | order | audit-lead",
  "submittedAt": "2026-12-09T10:15:00.000Z",
  "...": "fields"
}
```

- `contact` / `order`: `name`, `email`, `company`, `website`, `service`, `budget`, `message`,
  `auditId`, `auditUrl`, `storedInDatabase`, and for orders `quote` (the server-checked quote
  object) and `quoteSummary` (plain text).
- `audit-lead`: `email`, `url`, `hostname`, `auditId`, `overallScore`, `seoScore`, `geoScore`,
  `performanceScore`, `issueCount`, `source`, `consent`, `storedInDatabase`.
- Never sent: IP addresses (raw or hashed), user agents, any secret.

With `LEAD_WEBHOOK_SECRET` set, the request carries `X-Noticr-Signature: <hex>` where `<hex>` is the
lowercase hex HMAC-SHA256 of the exact raw body with the secret as key. The same value is also
added to the URL as `?noticr_sig=<hex>`, because Apps Script's `doPost` cannot read request headers.
The signature is not a secret; the shared secret never leaves the server.

The submission counts as delivered when the endpoint answers 2xx (after redirects) and does not
answer a JSON body with `"ok": false`. If no sink confirmed a contact message, the visitor still
sees "sent" plus WhatsApp / email buttons prefilled with their message (when
`NEXT_PUBLIC_WHATSAPP_NUMBER` / `NEXT_PUBLIC_CONTACT_EMAIL` are set), and a production error is
logged.

## Setup (about 10 minutes)

1. Create a Google Sheet (e.g. "noticr leads"). Leave it empty; the script adds the header row.
2. In the Sheet: **Extensions > Apps Script**. Delete the sample code and paste the script below. Save.
3. Make a secret: `openssl rand -hex 32`.
4. In Apps Script: **Project Settings (gear) > Script properties > Add script property**:
   name `NOTICR_SECRET`, value = the secret. Save.
5. **Deploy > New deployment**, type **Web app**. Execute as: **Me**. Who has access: **Anyone**
   (noticr's server has no Google login; the HMAC check is what keeps strangers out). Deploy, allow
   the permissions, and copy the **Web app URL** (ends in `/exec`).
6. In Vercel > Project > Settings > Environment Variables (Production), set
   `LEAD_WEBHOOK_URL` = the `/exec` URL and `LEAD_WEBHOOK_SECRET` = the same secret. Optionally set
   `NEXT_PUBLIC_WHATSAPP_NUMBER` (e.g. `+919876543210`) and `NEXT_PUBLIC_CONTACT_EMAIL`. Redeploy
   (the `NEXT_PUBLIC_` values are inlined at build time).
7. Check `/admin`: "Lead delivery" lists Webhook. Send a test message from `/contact`; a row appears.

To change the script later use **Deploy > Manage deployments > Edit (pencil) > Version: New
version**, which keeps the same URL. "New deployment" makes a new URL.

### Test from a terminal

```bash
URL='https://script.google.com/macros/s/XXXX/exec'
SECRET='the secret'
BODY='{"type":"contact","submittedAt":"'"$(date -u +%Y-%m-%dT%H:%M:%S.000Z)"'","name":"Test","email":"test@example.com","message":"Webhook test"}'
SIG=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$SECRET" -hex | sed 's/^.* //')
curl -sL -X POST "$URL?noticr_sig=$SIG" -H 'Content-Type: application/json' \
  -H "X-Noticr-Signature: $SIG" --data-binary "$BODY"
# => {"ok":true}
```

## Apps Script (copy-paste)

```javascript
/**
 * noticr lead webhook: appends each submission to the first sheet of this spreadsheet.
 * Script property NOTICR_SECRET must equal LEAD_WEBHOOK_SECRET on the noticr server.
 */
var COLUMNS = [
  'submittedAt', 'type', 'name', 'email', 'company', 'website', 'service', 'budget', 'message',
  'url', 'overallScore', 'seoScore', 'geoScore', 'performanceScore', 'issueCount',
  'auditId', 'auditUrl', 'quoteSummary', 'storedInDatabase', 'receivedAt', 'raw'
];
var MAX_AGE_MS = 10 * 60 * 1000; // reject replays of old requests

function doPost(e) {
  try {
    var body = e && e.postData ? e.postData.contents : '';
    var secret = PropertiesService.getScriptProperties().getProperty('NOTICR_SECRET');
    if (!secret) return reply_(false, 'NOTICR_SECRET not set');
    var given = String((e.parameter && e.parameter.noticr_sig) || '').toLowerCase();
    if (!safeEqual_(given, hmacHex_(body, secret))) return reply_(false, 'bad signature');

    var data = JSON.parse(body);
    var sent = Date.parse(data.submittedAt);
    if (!isFinite(sent) || Math.abs(Date.now() - sent) > MAX_AGE_MS) return reply_(false, 'stale');

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
      var row = COLUMNS.map(function (key) {
        if (key === 'receivedAt') return new Date().toISOString();
        if (key === 'raw') return cell_(body);
        var v = data[key];
        if (v === undefined || v === null) return '';
        return cell_(typeof v === 'object' ? JSON.stringify(v) : v);
      });
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return reply_(true);
  } catch (err) {
    return reply_(false, 'error');
  }
}

function hmacHex_(body, secret) {
  var sig = Utilities.computeHmacSha256Signature(
    Utilities.newBlob(body).getBytes(),
    Utilities.newBlob(secret).getBytes()
  );
  return sig.map(function (b) {
    var h = (b < 0 ? b + 256 : b).toString(16);
    return h.length === 1 ? '0' + h : h;
  }).join('');
}

/** Constant-time comparison of two hex strings. */
function safeEqual_(a, b) {
  if (a.length !== b.length || a.length === 0) return false;
  var diff = 0;
  for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Visitors type these values: stop them being read as formulas, and fit the cell limit. */
function cell_(v) {
  if (typeof v !== 'string') return v;
  var s = v.length > 49000 ? v.slice(0, 49000) : v;
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function reply_(ok, reason) {
  var out = ok ? { ok: true } : { ok: false, reason: reason };
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
```

## Notes

- The Sheet now holds personal data (names, emails, messages). Share it only with people who need
  it. **Privacy policy:** its service-provider list (src/content/legal.ts) names hosting, email and
  database providers but not Google Workspace / a webhook receiver; add it before turning this on.
- Apps Script web apps answer with a redirect; noticr follows it (the follow-up request is a GET
  without the body) and reads `{"ok":true}`.
- A failed webhook is not retried. If the database or email also failed, the visitor gets the
  WhatsApp / email buttons and the runtime log has an `UNDELIVERED` error.
- Any other https endpoint works (Zapier / Make / n8n catch hooks, your own API): verify
  `X-Noticr-Signature` against the raw body before parsing.
