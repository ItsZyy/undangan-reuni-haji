/* ============================================================
   BUKU TAMU — Google Apps Script
   Deploy sebagai Web App (Execute as: Me, Access: Anyone)
   ============================================================ */

const SHEET_NAME = 'Buku Tamu';

/**
 * GET — Ambil seluruh data buku tamu
 * Returns JSON: { success, data: [{ nama, kehadiran, pesan, waktu }], total }
 */
function doGet() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const data = sheet.getDataRange().getValues();
    const rows = [];

    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      rows.push({
        nama: row[0] || '',
        kehadiran: row[1] || '',
        pesan: row[2] || '',
        waktu: row[3] || '',
      });
    }

    // Urutkan dari yang terbaru (asumsi kolom D = timestamp)
    rows.reverse();

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, data: rows, total: rows.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * POST — Simpan data baru ke sheet
 * Expects JSON body: { nama, kehadiran, pesan }
 */
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    const body = JSON.parse(e.postData.contents);
    const now = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'dd MMM yyyy HH:mm');

    sheet.appendRow([
      body.nama || '',
      body.kehadiran || '',
      body.pesan || '',
      now,
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true, status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
