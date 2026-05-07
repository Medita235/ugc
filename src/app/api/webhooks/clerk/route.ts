import { NextResponse } from "next/server"
import { errorResponse } from "@/lib/security"

export async function POST(req: Request) {
  const buf = await req.text()
  const sig = req.headers.get("svix-signature")

  if (!sig) {
    return errorResponse("Missing svix-signature header", 400)
  }

  try {
    const { Webhook } = await import("svix")
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET!)
    const payload = wh.verify(buf, {
      "svix-id": req.headers.get("svix-id")!,
      "svix-timestamp": req.headers.get("svix-timestamp")!,
      "svix-signature": sig,
    }) as { type: string; data: { id: string } }

    if (payload.type === "user.created") {
      return NextResponse.json({ received: true, userId: payload.data.id })
    }

    return NextResponse.json({ received: true })
  } catch {
    return errorResponse("Invalid webhook signature", 400)
  }
}
