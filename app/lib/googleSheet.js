/**
 * Fetches rows from a Google Sheet tab and returns them as arrays of strings.
 * @param {string} sheetName - The tab name (e.g. "Sheet1", "Sheet2")
 * @returns {Promise<string[][]>} - Array of rows, each row is an array of cell values
 */
export async function fetchSheetRows(sheetName) {
  const sheetId = process.env.SHEET_ID;
  if (!sheetId) return null;

  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${sheetName}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;

  const text = await res.text();
  const json = JSON.parse(text.match(/setResponse\(([\s\S]+)\)/)[1]);

  return json.table.rows.map((row) =>
    row.c.map((c) => (c?.v != null ? String(c.v) : ""))
  );
}
