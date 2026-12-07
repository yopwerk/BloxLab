# BloxLab — Google Sheets Integration Setup

Connect the lead consultation form to Google Sheets in 10 minutes.
No coding required after this setup — every new lead appears in your sheet in real time.

---

## What you'll end up with

| Google Sheet column | Data |
|---|---|
| A — Timestamp | Submission time (Asia/Makassar / WITA timezone) |
| B — Full Name | Prospect's full name |
| C — WhatsApp Number | Prospect's WhatsApp number |
| D — Planned Scale | `1 Unit`, `2–5 Units`, or `6+ Units / Resort` |

---

## Step 1 — Create the Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet.
2. Name it something clear, e.g. **BloxLab Leads**.
3. Leave the first sheet empty — the script writes the header row automatically on the first submission.

---

## Step 2 — Open the Apps Script editor

1. Inside your spreadsheet, click **Extensions → Apps Script**.
2. The script editor opens in a new tab. You'll see a default `function myFunction() {}`.
3. **Delete everything** in the editor.

---

## Step 3 — Paste the script

1. Open the file `google-apps-script.js` in this project folder.
2. Copy its entire contents.
3. Paste it into the Apps Script editor (replacing the empty editor).
4. Click **Save** (Ctrl/Cmd + S). Name the project **BloxLab Lead Form** when prompted.

---

## Step 4 — Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon ⚙ next to "Select type" and choose **Web App**.
3. Configure the deployment:
   - **Description**: `BloxLab Lead Form v1`
   - **Execute as**: `Me` (your Google account)
   - **Who has access**: `Anyone`
4. Click **Deploy**.
5. Google will ask you to authorise the script — click **Authorize access**, choose your account, and click **Allow**.
6. After authorisation, you'll see a **Web App URL** like:
   ```
   https://script.google.com/macros/s/AKfycbXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec
   ```
7. **Copy this URL** — you'll need it in the next step.

> **Important:** "Anyone" access is required so the landing page (which visitors open in their browsers) can POST to the endpoint without authentication. The script only appends rows — it cannot read or delete your data.

---

## Step 5 — Add the URL to config.js

1. Open `config.js` in this project folder.
2. Find this line:
   ```js
   scriptUrl: '',
   ```
3. Replace the empty string with your Web App URL:
   ```js
   scriptUrl: 'https://script.google.com/macros/s/AKfycbXXXXXX.../exec',
   ```
4. Save `config.js`.

That's it. The forms on the landing page will now write to your Google Sheet on every successful submission.

---

## Step 6 — Test it

1. Open `index.html` in a browser (or your live URL).
2. Fill in the Hero form with test data:
   - Full Name: `Test Lead`
   - WhatsApp: `628123456789`
   - Planned Scale: any option
3. Click **Check My Plot Feasibility →**.
4. The button should show a spinner for ~1–2 seconds, then the **Thank You** modal appears.
5. Open your Google Sheet — you should see a new row with your test data.

**Health check:** Paste your Web App URL directly into a browser. You should see:
```json
{"result":"ok","service":"BloxLab Lead Form"}
```
If you see this, the script is deployed and responding correctly.

---

## Updating the script after changes

If you ever change `google-apps-script.js`:

1. Open **Extensions → Apps Script** in your spreadsheet.
2. Replace the script content with the new version.
3. Click **Deploy → Manage deployments**.
4. Click the pencil ✏ icon on your existing deployment.
5. Change the **Version** dropdown to **New version**.
6. Click **Deploy**.

> **Never click "New deployment"** for updates — that creates a different URL and you'd have to update `config.js` again.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Spinner runs forever | Wrong URL in `config.js`, or script not deployed | Check the URL, re-test the health check endpoint |
| "Server configuration error" message | Script returned an HTML error page | Re-authorise the script: open Apps Script → Run → `doGet` → Allow |
| Row appears but columns are shifted | Sheet already had data before first submission | Add headers manually: Timestamp / Full Name / WhatsApp Number / Planned Scale in row 1 |
| Submissions stop after a while | Apps Script authorisation expired | Open Apps Script editor, run any function manually, re-authorise |
| CORS error in browser console | Script not deployed as "Anyone" | Re-deploy with "Who has access: Anyone" |

---

## Security notes

- `config.js` is listed in `.gitignore` — it will not be committed to your repository.
- The Web App URL is not a secret (it's exposed in the browser's network requests), but it can only *append* data to your sheet — it cannot read or modify existing rows.
- If you want to restrict who can submit, add a shared secret token: append a `token` field in `config.js`, check it in `doPost`, and reject requests that don't match.
- The Apps Script performs server-side validation (name length, WhatsApp digit count, allowed scale values) before writing any row.
