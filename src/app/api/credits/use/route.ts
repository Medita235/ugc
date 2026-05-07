import { NextResponse } from "next/server"
import { securedRoute, errorResponse } from "@/lib/security"
import { creditUseSchema } from "@/lib/validations"

export async function POST(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  try {
    const body = await req.json()
    const parsed = creditUseSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues.map(e => e.message).join(", "), 400)
    }

    const { amount, type, description } = parsed.data

    return NextResponse.json({
      success: true,
      transaction: {
        id: `tx-${Date.now()}`,
        userId: sec.userId,
        amount: -amount,
        type: type || "usage",
        description: description || "Credit usage",
        createdAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    return errorResponse("Failed to process credits", 500)
  }
}

export async function GET(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  return NextResponse.json({
    userId: sec.userId,
    balance: 150,
    plan: "starter",
    transactions: [
      { id: "1", amount: -10, type: "video_generation", description: "Video generation", createdAt: new Date().toISOString() },
    ],
  })
}
