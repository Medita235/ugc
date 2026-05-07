"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  BarChart3,
  Search,
  Store,
  Video,
  DollarSign,
  Eye,
} from "lucide-react"
import Link from "next/link"

const stats = [
  { label: "Total Videos", value: "12", change: "+3 this week", icon: Video, color: "text-primary bg-primary/10" },
  { label: "Active Stores", value: "2", change: "1 draft, 1 live", icon: Store, color: "text-success bg-success/10" },
  { label: "Credits Used", value: "48", change: "of 150 this month", icon: BarChart3, color: "text-warning bg-warning/10" },
  { label: "Est. Revenue", value: "$1,240", change: "from connected stores", icon: DollarSign, color: "text-secondary bg-secondary/10" },
]

const onboardingSteps = [
  { title: "Find your first product", desc: "Search or import a product to analyze", done: true, href: "/dashboard/research" },
  { title: "Generate your first video", desc: "Pick an actor and create a UGC ad", done: false, href: "/dashboard/videos" },
  { title: "Build your store", desc: "Launch a Shopify store in 5 minutes", done: false, href: "/dashboard/stores" },
  { title: "Connect analytics", desc: "Link your store to track performance", done: false, href: "/dashboard/settings" },
]

const recentVideos = [
  { id: "1", name: "Kitchen Gadget Pro", status: "completed", date: "2 hours ago" },
  { id: "2", name: "Fitness Tracker Plus", status: "completed", date: "1 day ago" },
  { id: "3", name: "Pet Grooming Kit", status: "processing", date: "Just now" },
]

const recentProducts = [
  { name: "Portable Blender", score: 87, platform: "Shopify", price: "$24.99" },
  { name: "LED Face Mask", score: 92, platform: "Amazon", price: "$39.99" },
  { name: "Phone Tripod", score: 74, platform: "AliExpress", price: "$12.99" },
]

export function DashboardClient() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back. Here&apos;s your overview.</p>
        </div>
        <Link href="/dashboard/research">
          <Button className="gradient-bg text-white gap-2">
            <Search className="h-4 w-4" />
            Find Products
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.change}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Onboarding Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={25} className="mb-4" />
            <div className="space-y-3">
              {onboardingSteps.map((step) => (
                <Link
                  key={step.title}
                  href={step.href}
                  className="flex items-center gap-3 rounded-lg border border-border/50 p-3 hover:bg-muted/50 transition-colors"
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${step.done ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                    {step.done ? "✓" : step.title[0]}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{step.title}</div>
                    <div className="text-xs text-muted-foreground">{step.desc}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/dashboard/research">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Search className="h-4 w-4" /> Research Products
              </Button>
            </Link>
            <Link href="/dashboard/videos">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Video className="h-4 w-4" /> Generate Video
              </Button>
            </Link>
            <Link href="/dashboard/stores">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Store className="h-4 w-4" /> Build Store
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Videos</CardTitle>
            <Link href="/dashboard/videos" className="text-xs text-primary hover:underline">View all</Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentVideos.map((v) => (
              <div key={v.id} className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-muted">
                  <Video className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{v.name}</div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {v.status === "processing" ? (
                      <Badge variant="warning" className="text-[10px]">Processing</Badge>
                    ) : (
                      <Badge variant="success" className="text-[10px]">Ready</Badge>
                    )}
                    {v.date}
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Top Products</CardTitle>
            <Link href="/dashboard/research" className="text-xs text-primary hover:underline">View all</Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentProducts.map((p) => (
              <div key={p.name} className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                <div>
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.platform} • {p.price}</div>
                </div>
                <Badge variant={p.score >= 80 ? "success" : p.score >= 60 ? "warning" : "secondary"}>
                  Score: {p.score}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
