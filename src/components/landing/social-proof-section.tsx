"use client"

import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "I went from $0 to $4,200 in 14 days with zero video skills. Pasted a kitchen gadget link, picked an actor, clicked generate. The hardest part was choosing which actor to use.",
    name: "Sarah M.",
    role: "Dropshipper, 6 months",
    before: "$0 in sales (testing audiences)",
    after: "$4,200 in revenue at 3.4x ROAS",
    saved: "3 weeks of hiring a creator",
  },
  {
    quote: "I was using 3 different tools—one to spy, one to validate, one to build. AdFoundry collapsed my entire workflow into one platform. I went from testing 2 products a month to 8.",
    name: "Marcus C.",
    role: "E-commerce founder, 2 years",
    before: "2 products tested/month",
    after: "8 products tested/month",
    saved: "$450/mo on separate tools",
  },
]

export function SocialProofSection() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Real results from real users</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join 8,500+ dropshippers who transformed their business with AdFoundry.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border/50 bg-card p-8">
              <Quote className="h-8 w-8 text-primary/20 mb-4" />
              <p className="text-lg leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-muted/50 p-4">
                <div>
                  <div className="text-xs text-muted-foreground">Before</div>
                  <div className="text-sm font-semibold text-destructive">{t.before}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">After</div>
                  <div className="text-sm font-semibold text-success">{t.after}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Time Saved</div>
                  <div className="text-sm font-semibold text-primary">{t.saved}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
