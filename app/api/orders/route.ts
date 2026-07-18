import { NextRequest, NextResponse } from "next/server";
import { getProduct } from "@/lib/products";

const SHIPPING_FLAT = 149;

type OrderRequest = {
  lines: { slug: string; qty: number }[];
  customer: {
    name: string;
    email: string;
    address: string;
    city: string;
    pin: string;
  };
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as OrderRequest;

  if (!body?.lines?.length) {
    return NextResponse.json(
      { error: "Crate is empty." },
      { status: 400 }
    );
  }
  if (!body.customer?.name || !body.customer?.email || !body.customer?.address) {
    return NextResponse.json(
      { error: "Missing shipping details." },
      { status: 400 }
    );
  }

  // Recompute totals server-side rather than trusting client-sent prices.
  let subtotal = 0;
  const resolvedLines = [];
  for (const line of body.lines) {
    const product = getProduct(line.slug);
    if (!product) {
      return NextResponse.json(
        { error: `Unknown product: ${line.slug}` },
        { status: 400 }
      );
    }
    subtotal += product.price * line.qty;
    resolvedLines.push({
      slug: product.slug,
      title: product.title,
      qty: line.qty,
      price: product.price,
    });
  }

  const total = subtotal + SHIPPING_FLAT;
  const orderId = `SH-ORD-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json({
    order: {
      id: orderId,
      placedAt: new Date().toISOString(),
      lines: resolvedLines,
      subtotal,
      shipping: SHIPPING_FLAT,
      total,
      customer: body.customer,
    },
  });
}
