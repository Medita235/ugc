import { auth } from "@clerk/nextjs/server"
import { NextResponse } from "next/server"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

export function createRedisClient() {
  if (!process.env.UPSTASH_REDIS_URL) return null
  return Redis.fromEnv()
}

export function createRateLimiter() {
  const redis = createRedisClient()
  if (!redis) return null
  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "10 s"),
    analytics: true,
  })
}

export async function requireAuth() {
  const { userId } = await auth()
  if (!userId) {
    throw new Error("UNAUTHORIZED")
  }
  return userId
}

export async function checkRateLimit(req: Request) {
  const ratelimit = createRateLimiter()
  if (!ratelimit) return { success: true }

  const ip = req.headers.get("x-forwarded-for") ?? "unknown"
  const { success } = await ratelimit.limit(ip)
  return { success }
}

export function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

export async function securedRoute(req: Request) {
  try {
    const userId = await requireAuth()
    const rateCheck = await checkRateLimit(req)
    if (!rateCheck.success) {
      return { error: errorResponse("Too many requests. Please slow down.", 429) }
    }
    return { userId }
  } catch (e) {
    if (e instanceof Error && e.message === "UNAUTHORIZED") {
      return { error: errorResponse("Authentication required. Sign in to continue.", 401) }
    }
    return { error: errorResponse("Internal server error", 500) }
  }
}
