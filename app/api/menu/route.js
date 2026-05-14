import { NextResponse } from "next/server";
import { fetchSheetRows } from "../../lib/googleSheet";
import { menuCategories } from "../../data/menuData";

export async function GET() {
  try {
    const rows = await fetchSheetRows("Sheet2");
    if (!rows) return NextResponse.json(menuCategories);

    // columns: category, name, description, price, tag, image, active
    const categoryMap = new Map();
    rows.forEach(([category, name, description, price, tag, image, active]) => {
      if (active?.toLowerCase() !== "yes") return;
      if (!categoryMap.has(category)) categoryMap.set(category, []);
      categoryMap.get(category).push({ name, description, price, tag, image });
    });

    const categories = Array.from(categoryMap.entries()).map(([category, items]) => ({
      category,
      items,
    }));

    return NextResponse.json(categories.length ? categories : menuCategories);
  } catch {
    return NextResponse.json(menuCategories);
  }
}
