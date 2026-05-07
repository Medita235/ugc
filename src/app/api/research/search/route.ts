import { NextResponse } from "next/server"
import { securedRoute, errorResponse } from "@/lib/security"

export async function GET(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  const demoProducts = [
    { id: "1", title: "Portable Blender", salesNum: 2400, price: 24.99, score: 87, platform: "Shopify", sales: "2.4K/mo", category: "Kitchen" },
    { id: "2", title: "LED Face Mask", salesNum: 8100, price: 39.99, score: 92, platform: "Amazon", sales: "8.1K/mo", category: "Beauty" },
    { id: "3", title: "Fitness Tracker", salesNum: 12000, price: 49.99, score: 88, platform: "Amazon", sales: "12K/mo", category: "Sports" },
  ]

  return NextResponse.json({ products: demoProducts, total: demoProducts.length })
}
