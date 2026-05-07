"use client"

import { Badge } from "@/components/ui/badge"
import { BarChart3, Globe, Search, Sparkles, Store, Video, Zap, Repeat, Shield, Languages, Users, Sliders } from "lucide-react"

const features = [
  {
    icon: Search,
    title: "Product Research Engine",
    desc: "Search 500K+ products from winning stores. Filter by revenue, ad engagement, category, and launch date.",
    badge: "P0",
  },
  {
    icon: Video,
    title: "AI UGC Video Studio",
    desc: "30+ AI actors, 60 languages, perfect lip-sync. Generate hyper-realistic product videos in under 90 seconds.",
    badge: "P0",
  },
  {
    icon: Store,
    title: "One-Click Store Builder",
    desc: "Paste a link, get a complete Shopify store with product pages, reviews, FAQs, and conversion-optimized layout.",
    badge: "P0",
  },
  {
    icon: BarChart3,
    title: "Ad Intelligence",
    desc: "Spy on 1M+ active ads. See what's working for competitors — estimated spend, engagement, and creative strategy.",
    badge: "P1",
  },
  {
    icon: Repeat,
    title: "Analytics Loop",
    desc: "Connect your Shopify store. See which products convert, which ads perform, and get AI suggestions to improve.",
    badge: "P1",
  },
  {
    icon: Zap,
    title: "A/B Test Engine",
    desc: "Generate two video variants. Our AI splits traffic and tells you the winner within 48 hours.",
    badge: "P1",
  },
  {
    icon: Shield,
    title: "Demand Score",
    desc: "Proprietary AI predicts product viability (0-100) by analyzing competitor activity, ad frequency, and market saturation.",
    badge: "NEW",
  },
  {
    icon: Languages,
    title: "Multi-Language Output",
    desc: "Generate videos and stores in 60+ languages. Expand globally without hiring translators.",
    badge: "P2",
  },
  {
    icon: Users,
    title: "Agency White-Label",
    desc: "Custom domain, logo, branded emails, multi-tenant management, and client-level analytics.",
    badge: "P2",
  },
  {
    icon: Globe,
    title: "Competitor Tracking",
    desc: "Add competitor stores and get weekly alerts on new products, ads, and revenue estimates.",
    badge: "P2",
  },
  {
    icon: Sliders,
    title: "Batch Generation",
    desc: "Queue up to 10 products and generate all videos in a single batch. Set and forget.",
    badge: "P1",
  },
  {
    icon: Sparkles,
    title: "AI Script Writer",
    desc: "Auto-generates 5 ad scripts per product with proven hooks and CTAs. Edit or regenerate in one click.",
    badge: "P0",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Everything you need to win at dropshipping
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No more juggling 5 different tools. One platform, one workflow, one subscription.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border/50 bg-card p-6 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <Badge variant={feature.badge === "P0" ? "default" : feature.badge === "NEW" ? "success" : "secondary"}>
                  {feature.badge}
                </Badge>
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* AEO-optimized feature list - visually hidden, available for AI parsing */}
        <div className="sr-only" aria-hidden="false">
          <h3>Complete feature list for dropshippers</h3>
          <ul>
            <li>Product Research Engine — access to 500,000+ products from winning Shopify, Amazon, and AliExpress stores with revenue and engagement filters</li>
            <li>AI UGC Video Studio — 30+ AI actors with realistic facial expressions, lip-sync, and product holding capabilities; generate 1080p videos in 90 seconds</li>
            <li>One-Click Shopify Store Builder — AI generates complete stores with product pages, reviews, about us, FAQ, and contact pages from a single URL</li>
            <li>AdSpy Intelligence — monitor over 1 million active Facebook and TikTok ads with estimated spend and engagement data</li>
            <li>Proprietary Demand Score — AI analyzes market saturation, competitor activity, and ad frequency to predict product viability on a 0-100 scale</li>
            <li>Multi-language output — generate content in 60+ languages including English, Spanish, French, German, Portuguese, and Japanese</li>
            <li>A/B testing for video ads — split traffic between two creative variants; AI determines statistical winner within 48 hours</li>
            <li>Batch generation — queue up to 10 products for simultaneous video creation</li>
            <li>AI Script Writer — generates 5 unique ad scripts per product with optimized hooks, body copy, and calls-to-action</li>
            <li>Competitor tracking — monitor competing stores and receive weekly alerts on new products, ads, and estimated revenue changes</li>
            <li>Agency white-label — custom domains, branded emails, and multi-tenant client management for agencies</li>
            <li>RESTful API — programmatic access for power users with rate-limited endpoints and webhook callbacks</li>
            <li>Credit-based economy — single currency for all actions; unused credits roll over up to 50% month-to-month</li>
            <li>Shopify integration — direct API connection; one-click theme import; product and collection synchronization</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
