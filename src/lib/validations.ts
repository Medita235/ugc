import { z } from "zod"

export const urlImportSchema = z.object({
  url: z.string().url().refine(
    (val) => /^https?:\/\//i.test(val),
    { message: "URL must start with http:// or https://" }
  ),
})

export const videoGenerateSchema = z.object({
  productUrl: z.string().url(),
  script: z.string().min(10, "Script must be at least 10 characters").max(2000, "Script too long"),
  actorId: z.string().min(1, "Actor ID is required"),
  voiceId: z.string().min(1, "Voice ID is required"),
})

export const creditUseSchema = z.object({
  amount: z.number().int().positive("Amount must be positive").max(10000),
  type: z.string().optional(),
  description: z.string().max(500).optional(),
})

export const storeBuildSchema = z.object({
  productUrl: z.string().url(),
  storeName: z.string().min(2, "Store name must be at least 2 characters").max(50).regex(
    /^[a-zA-Z0-9\s-]+$/,
    "Store name can only contain letters, numbers, spaces, and hyphens"
  ),
  theme: z.enum(["minimal", "bold", "premium", "playful", "minimalist-dark"]).optional().default("minimal"),
})

export const productSearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  platform: z.string().optional(),
  sort: z.enum(["score", "sales"]).optional().default("score"),
})

export const stripeWebhookSchema = z.object({
  type: z.string(),
  data: z.object({
    object: z.record(z.string(), z.unknown()),
  }),
})

export const clerkWebhookSchema = z.object({
  type: z.string(),
  data: z.object({
    id: z.string(),
  }),
})
