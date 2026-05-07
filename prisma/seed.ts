import { PrismaClient } from "@prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import type { PoolConfig } from "@neondatabase/serverless"
import { config } from "dotenv"
import { resolve } from "path"

config({ path: resolve(".env") })

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error("DATABASE_URL must be set")

  if (url.startsWith("postgres")) {
    const poolConfig: PoolConfig = { connectionString: url }
    const adapter = new PrismaNeon(poolConfig)
    return new PrismaClient({ adapter })
  }
  return new PrismaClient()
}

const prisma = createPrismaClient()

async function main() {
  console.log("Seeding AdFoundry database...")

  const demoUser = await prisma.user.upsert({
    where: { clerkId: "demo_user_clerk_id" },
    update: {},
    create: {
      clerkId: "demo_user_clerk_id",
      email: "demo@adfoundry.app",
      name: "Demo User",
      credits: 100,
      plan: "PRO",
    },
  })

  console.log(`Created demo user: ${demoUser.email}`)

  const products = await Promise.all([
    prisma.product.create({
      data: {
        title: "Portable Blender",
        imageUrl: "https://images.unsplash.com/photo-1613068687893-5e85b4638b56?w=400",
        price: 24.99,
        platform: "amazon",
        salesScore: 8500,
        category: "kitchen",
        rating: 4.5,
        reviewCount: 12453,
      },
    }),
    prisma.product.create({
      data: {
        title: "LED Face Mask",
        imageUrl: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400",
        price: 89.99,
        platform: "shopify",
        salesScore: 6200,
        category: "beauty",
        rating: 4.2,
        reviewCount: 8732,
      },
    }),
    prisma.product.create({
      data: {
        title: "Phone Lens Kit",
        imageUrl: "https://images.unsplash.com/photo-1588591795084-1772cb3be1c7?w=400",
        price: 15.99,
        platform: "aliexpress",
        salesScore: 12000,
        category: "electronics",
        rating: 4.0,
        reviewCount: 22104,
      },
    }),
    prisma.product.create({
      data: {
        title: "Dog Hair Vacuum",
        imageUrl: "https://images.unsplash.com/photo-1544984243-ec57ea16fe25?w=400",
        price: 39.99,
        platform: "amazon",
        salesScore: 15000,
        category: "pets",
        rating: 4.6,
        reviewCount: 18765,
      },
    }),
  ])

  console.log(`Created ${products.length} products`)

  await prisma.video.create({
    data: {
      userId: demoUser.id,
      title: "Portable Blender Review",
      status: "completed",
      actorId: "actor-1",
      voiceId: "voice-1",
      productName: "Portable Blender",
      productImage: "https://images.unsplash.com/photo-1613068687893-5e85b4638b56?w=400",
      script: "Check out this amazing portable blender! Perfect for smoothies on the go...",
      videoUrl: "https://storage.example.com/video1.mp4",
      duration: 30,
    },
  })

  await prisma.video.create({
    data: {
      userId: demoUser.id,
      title: "LED Face Mask Demo",
      status: "completed",
      actorId: "actor-2",
      voiceId: "voice-2",
      productName: "LED Face Mask",
      productImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400",
      script: "Transform your skincare routine with this revolutionary LED face mask...",
      videoUrl: "https://storage.example.com/video2.mp4",
      duration: 45,
    },
  })

  await prisma.video.create({
    data: {
      userId: demoUser.id,
      title: "Phone Lens Kit Unboxing",
      status: "draft",
      actorId: "actor-3",
      voiceId: "voice-3",
      productName: "Phone Lens Kit",
      productImage: "https://images.unsplash.com/photo-1588591795084-1772cb3be1c7?w=400",
      script: "Ever wanted professional photos from your phone? This lens kit delivers...",
    },
  })

  console.log("Created demo videos")

  await prisma.creditTransaction.create({
    data: {
      userId: demoUser.id,
      amount: 100,
      type: "purchase",
      description: "Welcome bonus credits",
    },
  })

  await prisma.competitorTracker.create({
    data: {
      userId: demoUser.id,
      storeUrl: "https://www.amazon.com/stores/example",
      storeName: "Example Store",
    },
  })

  console.log("Seed completed successfully!")
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
