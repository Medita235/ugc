import { NextResponse } from "next/server"
import { errorResponse } from "@/lib/security"

export async function POST(req: Request) {
  const buf = await req.text()
  const sig = req.headers.get("stripe-signature")

  if (!sig) {
    return errorResponse("Missing stripe-signature header", 400)
  }

  let event: { type: string; data: { object: Record<string, unknown> } }

  try {
    const { stripe } = await import("@/lib/stripe")
    event = stripe.webhooks.constructEvent(
      buf,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    ) as unknown as typeof event
  } catch {
    return errorResponse("Invalid webhook signature", 400)
  }

  switch (event.type) {
    case "checkout.session.completed":
      return NextResponse.json({ received: true, type: "payment_success" })
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
      return NextResponse.json({ received: true, type: "subscription_update" })
    default:
      return NextResponse.json({ received: true })
  }
}
