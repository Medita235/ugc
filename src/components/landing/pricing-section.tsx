"use client"

import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    credits: 10,
    desc: "Test the waters",
    features: ["1 demo video", "10 product searches", "Basic support", "No store builder"],
    cta: "Get Started",
    href: "/sign-up",
    popular: false,
  },
  {
    name: "Starter",
    price: "$19",
    period: "/month",
    credits: 150,
    desc: "For hobbyists testing products",
    features: [
      "15 video ads/month",
      "Unlimited product searches",
      "1 store build/month",
      "Email support",
      "1 AI actor pack",
    ],
    cta: "Start $1 Trial",
    href: "/sign-up",
    popular: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    credits: 500,
    desc: "For serious dropshippers",
    features: [
      "50 video ads/month",
      "Unlimited + AdSpy access",
      "5 stores/month",
      "Priority chat support",
      "All 30+ AI actors",
      "A/B testing",
      "Custom voice cloning",
    ],
    cta: "Start $1 Trial",
    href: "/sign-up",
    popular: true,
  },
  {
    name: "Agency",
    price: "$149",
    period: "/month",
    credits: 2000,
    desc: "For agencies & power sellers",
    features: [
      "200 video ads/month",
      "Full AdSpy + API access",
      "25 stores/month",
      "Dedicated support",
      "White-label option",
      "Multi-brand management",
      "Client-level analytics",
    ],
    cta: "Contact Sales",
    href: "/pricing",
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start with $1 for 7 days. No contracts, no hidden fees. Save 30% with annual billing.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-4">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col",
                plan.popular && "border-primary shadow-lg shadow-primary/10 scale-105"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="inline-flex rounded-full gradient-bg px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </div>
                </div>
              )}
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.desc}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{plan.credits}</span> credits/mo
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <a href={plan.href} className="w-full">
                  <Button
                    className={cn("w-full", plan.popular && "gradient-bg text-white")}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>All plans include: 30% annual discount • Credit rollover (up to 50%) • Cancel anytime</p>
          <p className="mt-1">Overage: $5 per 10 bonus credits • Enterprise: custom pricing for 10+ seats</p>
        </div>
      </div>
    </section>
  )
}
