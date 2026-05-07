"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, TrendingUp, Star, ExternalLink, Zap } from "lucide-react"
import { CATEGORIES, PLATFORMS } from "@/lib/constants"
import Link from "next/link"

function parseSales(str: string): number {
  const num = parseFloat(str.replace(/[^0-9.]/g, ""))
  if (str.includes("K")) return num * 1000
  if (str.includes("M")) return num * 1000000
  return num
}

const demoProducts = [
  { id: 1, title: "Portable Blender", price: 24.99, score: 87, platform: "Shopify", sales: "2.4K/mo", salesNum: 2400, category: "Kitchen", ads: 12 },
  { id: 2, title: "LED Face Mask", price: 39.99, score: 92, platform: "Amazon", sales: "8.1K/mo", salesNum: 8100, category: "Beauty", ads: 34 },
  { id: 3, title: "Phone Tripod", price: 12.99, score: 74, platform: "AliExpress", sales: "1.2K/mo", salesNum: 1200, category: "Electronics", ads: 8 },
  { id: 4, title: "Pet Grooming Kit", price: 29.99, score: 81, platform: "Shopify", sales: "3.7K/mo", salesNum: 3700, category: "Pet Supplies", ads: 19 },
  { id: 5, title: "Fitness Tracker", price: 49.99, score: 88, platform: "Amazon", sales: "12K/mo", salesNum: 12000, category: "Sports", ads: 45 },
  { id: 6, title: "Air Fryer Liners", price: 9.99, score: 76, platform: "AliExpress", sales: "5.5K/mo", salesNum: 5500, category: "Kitchen", ads: 22 },
  { id: 7, title: "Wireless Earbuds", price: 34.99, score: 69, platform: "Shopify", sales: "950/mo", salesNum: 950, category: "Electronics", ads: 6 },
  { id: 8, title: "Yoga Mat Premium", price: 44.99, score: 84, platform: "Amazon", sales: "6.2K/mo", salesNum: 6200, category: "Sports", ads: 28 },
  { id: 9, title: "Under-Eye Patches", price: 19.99, score: 79, platform: "TikTok Shop", sales: "4.1K/mo", salesNum: 4100, category: "Beauty", ads: 15 },
  { id: 10, title: "Car Phone Mount", price: 15.99, score: 72, platform: "AliExpress", sales: "3.0K/mo", salesNum: 3000, category: "Automotive", ads: 11 },
]

export function ResearchClient() {
  const [query, setQuery] = useState("")
  const [url, setUrl] = useState("")
  const [analyzing, setAnalyzing] = useState(false)
  const [category, setCategory] = useState("All")
  const [platform, setPlatform] = useState("All")
  const [sort, setSort] = useState("score")

  const filtered = demoProducts
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => platform === "All" || p.platform === platform)
    .filter((p) => !query || p.title.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (sort === "score") return b.score - a.score
      return parseSales(b.sales) - parseSales(a.sales)
    })

  const handleAnalyze = () => {
    if (!url) return
    setAnalyzing(true)
    setTimeout(() => setAnalyzing(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Product Research</h1>
        <p className="text-sm text-muted-foreground">Find winning products from 500K+ stores. Paste a URL or search our database.</p>
      </div>

      <Tabs defaultValue="search">
        <TabsList>
          <TabsTrigger value="search" className="gap-2"><Search className="h-4 w-4" /> Search Database</TabsTrigger>
          <TabsTrigger value="import" className="gap-2"><ExternalLink className="h-4 w-4" /> Import URL</TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products, keywords, or brands..."
                className="pl-9"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[140px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                {PLATFORMS.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[130px]">
                <TrendingUp className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="score">Demand Score</SelectItem>
                <SelectItem value="sales">Monthly Sales</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 text-muted-foreground">
              <Search className="mx-auto h-8 w-8 mb-3 opacity-50" />
              <p>No products found matching your criteria.</p>
              <p className="text-sm mt-1">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <Card key={product.id} className="group hover:border-primary/30 transition-all">
                  <CardContent className="p-0">
                    <div className="aspect-square bg-muted flex items-center justify-center rounded-t-xl">
                      <div className="text-4xl opacity-20">{product.title[0]}</div>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-sm line-clamp-1">{product.title}</h3>
                        <span className="text-sm font-bold">${product.price}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-[10px]">{product.platform}</Badge>
                        <span>{product.sales}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`flex items-center gap-1 text-xs font-semibold ${product.score >= 80 ? "text-success" : product.score >= 60 ? "text-warning" : "text-muted-foreground"}`}>
                          <Star className="h-3 w-3 fill-current" />
                          Score: {product.score}
                        </div>
                        <Badge variant="outline" className="text-[10px]">{product.ads} ads</Badge>
                      </div>
                      <div className="flex gap-2 pt-1">
                        <Link href="/dashboard/videos" className="flex-1">
                          <Button size="sm" className="w-full gradient-bg text-white gap-1">
                            <Zap className="h-3 w-3" /> Generate Ad
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="import" className="space-y-4">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold">Import Product by URL</h3>
                <p className="text-sm text-muted-foreground">Paste a link from Amazon, Shopify, or AliExpress. Our AI extracts images, features, and pricing.</p>
              </div>
              <div className="flex gap-3">
                <Input
                  placeholder="https://www.amazon.com/dp/example"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1"
                />
                <Button
                  className="gradient-bg text-white"
                  disabled={!url || analyzing}
                  onClick={handleAnalyze}
                >
                  <Zap className="h-4 w-4 mr-2" /> {analyzing ? "Analyzing..." : "Analyze"}
                </Button>
              </div>
            </CardContent>
          </Card>
          {analyzing && (
            <Card className="border-primary/30">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-muted animate-pulse" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-48 animate-pulse rounded bg-muted" />
                    <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                  </div>
                  <div className="text-sm text-muted-foreground animate-pulse">Analyzing...</div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
