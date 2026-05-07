import { NextResponse } from "next/server"
import { securedRoute, errorResponse } from "@/lib/security"
import { z } from "zod"

const purchaseSchema = z.object({
  planId: z.enum(["free", "starter", "pro", "agency"]),
})

export async function POST(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  try {
    const body = await req.json()
    const parsed = purchaseSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues.map(e => e.message).join(", "), 400)
    }

    return NextResponse.json({ success: true, checkoutUrl: "/dashboard/settings" })
  } catch (error) {
    return errorResponse("Failed to create checkout session", 500)
  }
}
