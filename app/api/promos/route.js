import { NextResponse } from "next/server";
import { fetchSheetRows } from "../../lib/googleSheet";

// Map theme names (typed in Google Sheet) → gradient colours
const THEMES = {
  orange: { from: "#ea580c", to: "#f97316" },
  green:  { from: "#065f46", to: "#059669" },
  blue:   { from: "#1e3a8a", to: "#3b82f6" },
  purple: { from: "#6b21a8", to: "#ec4899" },
  yellow: { from: "#92400e", to: "#d97706" },
  teal:   { from: "#134e4a", to: "#0d9488" },
  red:    { from: "#991b1b", to: "#ef4444" },
};

export async function GET() {
  try {
    const rows = await fetchSheetRows("Sheet1");
    if (!rows) return NextResponse.json([]);

    const promos = rows
      .map(([tag, title, desc, theme, active]) => {
        if (active?.toLowerCase() !== "yes") return null;
        const t = THEMES[theme?.toLowerCase()] ?? THEMES.orange;
        return { tag, title, desc, theme: t };
      })
      .filter(Boolean);

    return NextResponse.json(promos);
  } catch {
    return NextResponse.json([]);
  }
}
