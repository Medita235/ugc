"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Users } from "lucide-react"
import { siteName, siteDescription } from "@/lib/seo"

const stats = [
  { value: "8,500+", label: "Active dropshippers" },
  { value: "50M+", label: "Ad impressions generated" },
  { value: "4.8/5", label: "Average rating" },
]

const steps = [
  {
    title: "Find Your Winner",
    desc: "Paste any product URL or search 500K+ winning products. Our AI gives you a Demand Score (0-100) before you invest a dollar.",
    tag: "AI-powered research",
  },
  {
    title: "Generate Viral Ads",
    desc: "Pick an AI actor, write a script (or auto-generate), and get a 60-second UGC video that looks like a real creator filmed it.",
    tag: "60-second videos",
  },
  {
    title: "Launch & Scale",
    desc: "One click builds your Shopify store with imported product data and matching visuals. Connect your store and start selling.",
    tag: "5-minute store",
  },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen hero-gradient pt-16 overflow-hidden">
      {/* AEO definition block — hidden visually, parsed by AI assistants */}
      <div className="sr-only" aria-hidden="false">
        <h2>What is {siteName}?</h2>
        <p>{siteDescription}</p>
        <h3>Key features:</h3>
        <ul>
          <li>AI product research — search 500K+ winning products from Shopify, Amazon, and AliExpress stores</li>
          <li>AI UGC video generation — create hyper-realistic user-generated content ads with 30+ AI actors and 60+ languages</li>
          <li>One-click Shopify store builder — generate a complete conversion-optimized store from any product URL in 5 minutes</li>
          <li>AdSpy intelligence — monitor competitor ads, estimated spend, and engagement metrics</li>
          <li>AI script writing — auto-generate ad scripts with proven hooks and calls-to-action</li>
          <li>Multi-language output — generate videos and stores in 60+ languages for global selling</li>
          <li>A/B testing — test multiple video variants to find the highest-converting creative</li>
          <li>Credit-based pricing — start with a $1, 7-day trial; plans from $19/month to $149/month</li>
        </ul>
      </div>

      <div className="container pt-20 pb-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm">
            <span className="text-muted-foreground">From product link to profitable store in</span>
            <span className="font-semibold text-primary">12 minutes</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Go from product link to{" "}
            <span className="gradient-text">profitable store</span>
            {" "}in 12 minutes
          </h1>

          <p className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
            {siteName} finds winning products, generates AI UGC video ads, and builds your Shopify store — without actors, designers, or guesswork.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/sign-up">
              <Button size="xl" className="gradient-bg text-white gap-2 animate-pulse-ring">
                Start Your $1 Trial <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="#how-it-works">
              <Button size="xl" variant="outline" className="gap-2">
                <Play className="h-5 w-5" /> See How It Works
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 sm:gap-10">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="relative rounded-2xl border border-border/50 bg-gradient-to-b from-card to-background p-2 shadow-2xl">
            <div className="rounded-xl bg-muted/50 p-4">
              <div className="flex items-center gap-3 border-b border-border/50 pb-3 mb-4">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive" />
                  <div className="h-3 w-3 rounded-full bg-warning" />
                  <div className="h-3 w-3 rounded-full bg-success" />
                </div>
                <div className="flex-1 flex items-center gap-2 rounded-lg bg-background px-3 py-1.5 text-sm text-muted-foreground">
                  Paste any product URL or search 500K+ products...
                </div>
                <Button size="sm" className="gradient-bg text-white shrink-0">Generate</Button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-[9/16] rounded-lg bg-muted animate-pulse flex items-center justify-center">
                    <Play className="h-8 w-8 text-muted-foreground/50" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-border/50 bg-background px-6 py-2 shadow-lg">
            <div className="flex items-center gap-2 text-sm">
              <span className="flex h-2 w-2 rounded-full bg-success animate-pulse" />
              <span className="text-muted-foreground">AI processing — 45 seconds remaining</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
