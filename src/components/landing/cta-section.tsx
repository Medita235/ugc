"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl gradient-bg px-8 py-16 text-center text-white">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <div className="relative">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Ready to build your first profitable store?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Join 8,500+ dropshippers who use AdFoundry to find winning products, create viral ads, and launch stores in minutes.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/sign-up">
                <Button size="xl" variant="secondary" className="gap-2 bg-white text-primary hover:bg-white/90">
                  Start Your $1 Trial <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="xl" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  See Plans
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/60">
              $1 for 7 days • Cancel anytime • No contracts
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
