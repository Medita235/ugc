import { NextResponse } from "next/server"
import { securedRoute, errorResponse } from "@/lib/security"
import { videoGenerateSchema } from "@/lib/validations"

export async function POST(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  try {
    const body = await req.json()
    const parsed = videoGenerateSchema.safeParse(body)
    if (!parsed.success) {
      return errorResponse(parsed.error.issues.map(e => e.message).join(", "), 400)
    }

    const { productUrl, script, actorId, voiceId } = parsed.data

    const video = {
      id: `vid-${Date.now()}`,
      userId: sec.userId,
      status: "processing",
      productUrl,
      actorId,
      voiceId,
      script: script.slice(0, 100),
      createdAt: new Date().toISOString(),
      estimatedTime: 90,
    }

    return NextResponse.json({ success: true, video })
  } catch (error) {
    return errorResponse("Failed to generate video", 500)
  }
}

export async function GET(req: Request) {
  const sec = await securedRoute(req)
  if ("error" in sec) return sec.error

  const videos = [
    { id: "1", title: "Kitchen Gadget Pro", status: "completed", actor: "Mia", duration: 45, userId: sec.userId, createdAt: new Date().toISOString() },
    { id: "2", title: "Fitness Tracker Plus", status: "completed", actor: "Alex", duration: 55, userId: sec.userId, createdAt: new Date(Date.now() - 86400000).toISOString() },
  ]

  return NextResponse.json({ videos })
}
