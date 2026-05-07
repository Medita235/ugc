import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  typescript: true,
})

export const PLANS = {
  FREE: { id: "free", name: "Free", price: 0, credits: 10, stripePriceId: null },
  STARTER: { id: "starter", name: "Starter", price: 19, credits: 150, stripePriceId: "price_starter" },
  PRO: { id: "pro", name: "Pro", price: 49, credits: 500, stripePriceId: "price_pro" },
  AGENCY: { id: "agency", name: "Agency", price: 149, credits: 2000, stripePriceId: "price_agency" },
} as const

export const CREDIT_COST = {
  videoGenerate: 10,
  storeBuild: 15,
  productSearch: 1,
  urlImport: 2,
  scriptGenerate: 3,
  staticAdGenerate: 5,
  voiceClone: 20,
  competitorTrack: 5,
  adSpySearch: 2,
} as const
