"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-bg">
            <span className="text-sm font-bold text-white">A</span>
          </div>
          <span className="text-lg font-bold">AdFoundry</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </Link>
          <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Blog
          </Link>
          <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
          <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            FAQ
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/sign-in">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/sign-up">
            <Button size="sm" className="gradient-bg text-white">Start $1 Trial</Button>
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border/50 bg-background p-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link href="#how-it-works" className="text-sm" onClick={() => setOpen(false)}>How It Works</Link>
            <Link href="#features" className="text-sm" onClick={() => setOpen(false)}>Features</Link>
            <Link href="/blog" className="text-sm" onClick={() => setOpen(false)}>Blog</Link>
            <Link href="/pricing" className="text-sm" onClick={() => setOpen(false)}>Pricing</Link>
            <Link href="#faq" className="text-sm" onClick={() => setOpen(false)}>FAQ</Link>
            <div className="flex gap-2 pt-2">
              <Link href="/sign-in"><Button variant="outline" size="sm">Sign In</Button></Link>
              <Link href="/sign-up"><Button size="sm" className="gradient-bg text-white">Start $1 Trial</Button></Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
