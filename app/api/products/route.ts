import { NextRequest, NextResponse } from "next/server";
import { getByCategory } from "@/lib/products";

export function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category") ?? "all";
  const products = getByCategory(category);
  return NextResponse.json({ products });
}
