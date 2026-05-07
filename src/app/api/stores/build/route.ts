import { NextResponse } from "next/server"
import { securedRoute, errorResponse } from "@/lib/security"
import { storeBuildSchema } from "@/lib/validations"

export async function POST(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  try {
    const body = await req.json()
    const parsed = storeBuildSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues.map(e => e.message).join(", "), 400)
    }

    const { productUrl, storeName, theme } = parsed.data

    const sanitizedSlug = storeName.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").slice(0, 40)

    const store = {
      id: `store-${Date.now()}`,
      userId: sec.userId,
      name: storeName,
      status: "draft",
      theme,
      previewUrl: `https://${sanitizedSlug}.myshopify.com`,
      pages: ["Home", "Product", "About", "FAQ", "Contact", "Reviews"],
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json({ success: true, store })
  } catch (error) {
    return errorResponse("Failed to build store", 500)
  }
}
