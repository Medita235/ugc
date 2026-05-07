"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Search, Sparkles, Store, Video } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "1. Find Your Winner",
    desc: "Paste any product URL or search 500K+ winning products. AI gives you a Demand Score (0-100) before you invest a dollar.",
    tag: "AI-powered research",
    color: "from-primary to-purple-500",
  },
  {
    icon: Sparkles,
    title: "2. Generate Viral Ads",
    desc: "Pick an AI actor, auto-generate a script, and get a 60-second UGC video that looks like a real creator filmed it.",
    tag: "60-second videos",
    color: "from-secondary to-orange-500",
  },
  {
    icon: Store,
    title: "3. Launch & Scale",
    desc: "One click builds your Shopify store with imported product data and matching visuals. Connect and start selling.",
    tag: "5-minute store",
    color: "from-green-500 to-emerald-500",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Three clicks. One empire.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From product discovery to live store with ads in under 30 minutes.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              {i < steps.length - 1 && (
                <div className="absolute -right-4 top-12 hidden md:block">
                  <ArrowRight className="h-6 w-6 text-muted-foreground/30" />
                </div>
              )}
              <div className="rounded-2xl border border-border/50 bg-card p-8 hover:border-primary/20 transition-colors">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${step.color} mb-4`}>
                  <step.icon className="h-6 w-6 text-white" />
                </div>
                <div className="mb-2 inline-flex rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                  {step.tag}
                </div>
                <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
