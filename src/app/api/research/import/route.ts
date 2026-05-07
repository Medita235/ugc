import { NextResponse } from "next/server"
import { securedRoute, errorResponse } from "@/lib/security"
import { urlImportSchema } from "@/lib/validations"

export async function POST(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  try {
    const body = await req.json()
    const parsed = urlImportSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues.map(e => e.message).join(", "), 400)
    }

    const { url } = parsed.data

    const result = {
      title: "Example Product",
      price: 24.99,
      currency: "USD",
      images: ["https://example.com/img1.jpg"],
      description: "Product extracted from URL.",
      platform: url.includes("amazon") ? "amazon" : url.includes("shopify") ? "shopify" : "generic",
      demandScore: 87,
    }

    return NextResponse.json({ success: true, product: result })
  } catch (error) {
    return errorResponse("Failed to analyze URL", 500)
  }
}

export async function GET(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  const { searchParams } = new URL(req.url)
  const query = searchParams.get("q")?.toLowerCase() || ""
  const category = searchParams.get("category") || "All"
  const platform = searchParams.get("platform") || "All"

  const demoProducts = [
    { id: "1", title: "Portable Blender", salesNum: 2400, score: 87, platform: "Shopify", sales: "2.4K/mo", category: "Kitchen" },
    { id: "2", title: "LED Face Mask", salesNum: 8100, score: 92, platform: "Amazon", sales: "8.1K/mo", category: "Beauty" },
    { id: "3", title: "Fitness Tracker", salesNum: 12000, score: 88, platform: "Amazon", sales: "12K/mo", category: "Sports" },
  ]

  let filtered = demoProducts
  if (query) filtered = filtered.filter((p) => p.title.toLowerCase().includes(query))
  if (category !== "All") filtered = filtered.filter((p) => p.category === category)
  if (platform !== "All") filtered = filtered.filter((p) => p.platform === platform)

  return NextResponse.json({ products: filtered, total: filtered.length })
}
