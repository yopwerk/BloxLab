/**
 * BloxLab — Google Apps Script Web App
 * ─────────────────────────────────────────────────────────────
 * HOW TO USE
 * 1. Open your Google Sheet
 * 2. Extensions → Apps Script
 * 3. Delete all existing code, paste this entire file
 * 4. Click Save, then Deploy → New deployment
 *    · Type: Web app
 *    · Execute as: Me
 *    · Who has access: Anyone
 * 5. Copy the Web App URL and paste it into config.js as
 *    SHEETS_ENDPOINT
 *
 * Sheet columns (auto-created on first submission):
 *   A  Timestamp
 *   B  Full Name
 *   C  WhatsApp Number
 *   D  Primary Goal
 *   E  Estimated Plot Size
 *   F  Source Form          (hero | bento)
 *   G  User Agent
 * ─────────────────────────────────────────────────────────────
 */

// ─────────────────────────────────────────────
// CONFIGURATION
// ─────────────────────────────────────────────

/** Column headers — order must match appendRow() call below */
const HEADERS = [
  'Timestamp',
  'Full Name',
  'WhatsApp Number',
  'Primary Goal',
  'Estimated Plot Size',
  'Source Form',
  'User Agent',
];

/** Accepted values for the Primary Goal field */
const VALID_GOALS = [
  'Maximize Plot',
  'Hard-to-Reach Terrain',
  'Faster & Cost-Efficient',
];

/** Accepted values for Estimated Plot Size (free text also allowed) */
const PRESET_SIZES = ['~100 sqm', '150–250 sqm', '300+ sqm', 'Custom'];

/** Timezone for human-readable timestamps stored in the sheet */
const TZ = 'Asia/Makassar'; // WITA — adjust to your team's timezone

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────

/**
 * Return a JSON ContentService output.
 * Apps Script Web Apps don't support custom HTTP status codes,
 * so the result field ("success" / "error") carries the status.
 */
function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Trim, collapse internal whitespace, and hard-cap length.
 * Returns empty string for any non-string input.
 */
function sanitise(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen || 500);
}

/**
 * Returns true when the value contains 8–15 digits
 * after stripping common phone-number formatting chars.
 */
function isValidWA(val) {
  const digits = val.replace(/[\s\-\(\)\+]/g, '');
  return /^\d{8,15}$/.test(digits);
}

/**
 * Convert a client-sent ISO timestamp to a human-readable local string.
 * Falls back to server time if the client value is missing or unparseable.
 */
function formatTimestamp(raw) {
  try {
    const d = new Date(raw);
    if (!isNaN(d.getTime())) {
      return Utilities.formatDate(d, TZ, 'yyyy-MM-dd HH:mm:ss');
    }
  } catch (_) {}
  return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');
}

/**
 * Write the header row once, only when the sheet is completely empty.
 * Also applies basic formatting so the sheet is easy to scan.
 */
function ensureHeaders(sheet) {
  if (sheet.getLastRow() > 0) return;

  sheet.appendRow(HEADERS);
  sheet.setFrozenRows(1);

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange
    .setFontWeight('bold')
    .setBackground('#1a2225')
    .setFontColor('#E88B4D');  // BloxLab amber

  // Column widths (px)
  const widths = [170, 200, 170, 200, 170, 100, 280];
  widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));
}

// ─────────────────────────────────────────────
// ENTRY POINTS
// ─────────────────────────────────────────────

/**
 * doPost — receives form submissions from the landing page.
 *
 * Expected FormData fields:
 *   timestamp         ISO 8601 string from the client
 *   fullName          string, min 2 chars
 *   whatsappNumber    string, 8–15 digits (may contain +, spaces, dashes)
 *   primaryGoal       one of VALID_GOALS
 *   estimatedPlotSize preset label or custom string (optional)
 *   sourceForm        "hero" | "bento"  (optional, defaults to "hero")
 *   userAgent         navigator.userAgent from client (optional)
 */
function doPost(e) {
  try {
    const p = e.parameter || {};

    // ── 1. Parse & sanitise ──────────────────
    const fullName         = sanitise(p.fullName,          100);
    const whatsappNumber   = sanitise(p.whatsappNumber,     25);
    const primaryGoal      = sanitise(p.primaryGoal,        60);
    const estimatedPlotSize = sanitise(p.estimatedPlotSize, 80);
    const sourceForm       = sanitise(p.sourceForm,         20) || 'hero';
    const userAgent        = sanitise(p.userAgent,         300);
    const tsRaw            = sanitise(p.timestamp,          40);

    // ── 2. Server-side validation ────────────
    if (fullName.length < 2) {
      return jsonResponse({ result: 'error', error: 'Full name too short' });
    }
    if (!isValidWA(whatsappNumber)) {
      return jsonResponse({ result: 'error', error: 'Invalid WhatsApp number' });
    }
    // Accept any non-empty primaryGoal (client pills already restrict choices)
    if (primaryGoal.length === 0) {
      return jsonResponse({ result: 'error', error: 'Primary goal is required' });
    }

    // ── 3. Format timestamp ──────────────────
    const timestamp = formatTimestamp(tsRaw);

    // ── 4. Write row ─────────────────────────
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    ensureHeaders(sheet);

    sheet.appendRow([
      timestamp,
      fullName,
      whatsappNumber,
      primaryGoal,
      estimatedPlotSize || '—',
      sourceForm,
      userAgent || '—',
    ]);

    // ── 5. Return success ────────────────────
    return jsonResponse({ result: 'success' });

  } catch (err) {
    console.error('BloxLab doPost error:', err.message, err.stack);
    return jsonResponse({ result: 'error', error: 'Internal script error' });
  }
}

/**
 * doGet — health-check endpoint.
 * Open the Web App URL in a browser after deploying.
 * Should return: { "result": "ok", "service": "BloxLab Lead Form" }
 */
function doGet() {
  return jsonResponse({
    result:    'ok',
    service:   'BloxLab Lead Form',
    timestamp: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'),
  });
}
