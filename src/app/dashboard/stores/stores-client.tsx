"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Store, ExternalLink, Sparkles, Eye, RefreshCw, CheckCircle2 } from "lucide-react"
import { STORE_THEMES } from "@/lib/constants"
import Link from "next/link"

const initialStores = [
  { id: 1, name: "KitchenPro Store", status: "live" as const, product: "Portable Blender", theme: "minimal", created: "2 days ago", url: "kitchenpro.myshopify.com" },
  { id: 2, name: "GlowBeauty Shop", status: "draft" as const, product: "LED Face Mask", theme: "premium", created: "1 hour ago", url: null },
]

export function StoresClient() {
  const [stores, setStores] = useState(initialStores)
  const [productUrl, setProductUrl] = useState("")
  const [storeName, setStoreName] = useState("")
  const [theme, setTheme] = useState("minimal")
  const [building, setBuilding] = useState(false)

  useEffect(() => {
    if (!building) return
    const id = setTimeout(() => {
      setBuilding(false)
      setStores((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: storeName,
          status: "draft" as const,
          product: productUrl.split("/").pop() || "New Product",
          theme,
          created: "Just now",
          url: null,
        },
      ])
    }, 4000)
    return () => clearTimeout(id)
  }, [building, storeName, productUrl, theme])

  const handleBuild = () => {
    if (!productUrl || !storeName) return
    setBuilding(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Store Builder</h1>
        <p className="text-sm text-muted-foreground">Build a complete Shopify store from any product link in 5 minutes.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Store Details</h3>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Product URL</label>
                <Input
                  placeholder="https://www.amazon.com/dp/example"
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Store Name</label>
                <Input
                  placeholder="My Awesome Store"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1.5 block">Theme</label>
                <div className="grid grid-cols-5 gap-2">
                  {STORE_THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`rounded-lg border p-3 text-center transition-all ${
                        theme === t.id
                          ? "border-primary bg-primary/5 ring-1 ring-primary"
                          : "border-border/50 hover:border-primary/30"
                      }`}
                    >
                      <div className={`mx-auto mb-1 h-8 w-8 rounded ${t.id === "minimal" ? "bg-white" : t.id === "bold" ? "bg-gray-900" : t.id === "premium" ? "bg-amber-100" : t.id === "playful" ? "bg-pink-100" : "bg-gray-800"}`} />
                      <div className="text-xs font-medium">{t.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <Button
                size="lg"
                className="w-full gradient-bg text-white gap-2"
                disabled={!productUrl || !storeName || building}
                onClick={handleBuild}
              >
                {building ? (
                  <>
                    <RefreshCw className="h-5 w-5 animate-spin" />
                    Building your store... (15 credits)
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" /> Build Store (15 credits)
                  </>
                )}
              </Button>

              {building && (
                <div className="space-y-2 text-sm">
                  {[
                    "Analyzing product data...",
                    "Generating product descriptions...",
                    "Creating store pages...",
                    "Optimizing for conversions...",
                    "Almost done!",
                  ].map((step, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${i < 3 ? "bg-success animate-pulse" : "bg-muted"}`} />
                      <span className={i < 3 ? "text-foreground" : "text-muted-foreground"}>{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {building && (
            <Card className="border-primary/30">
              <CardContent className="p-6">
                <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <Store className="mx-auto h-12 w-12 text-muted-foreground/50" />
                    <p className="mt-2 text-sm text-muted-foreground">Store preview loading...</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="text-sm font-semibold">Quick Actions</h4>
              <Link href="/dashboard/videos">
                <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                  Generate Video for This Product
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="text-sm font-semibold">Included Pages</h4>
              {["Homepage", "Product Page", "About Us", "FAQ", "Contact", "Reviews"].map((page) => (
                <div key={page} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-3 w-3 text-success" />
                  <span className="text-muted-foreground">{page}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Your Stores</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {stores.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No stores yet. Build your first one above.
            </div>
          ) : (
            stores.map((store) => (
              <div key={store.id} className="flex items-center gap-4 rounded-lg border border-border/50 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                  <Store className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{store.name}</span>
                    <Badge variant={store.status === "live" ? "success" : "secondary"}>
                      {store.status === "live" ? "Live" : "Draft"}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {store.product} • {store.created}
                    {store.url && <span className="ml-2">• {store.url}</span>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                  {store.status === "draft" && (
                    <Button size="sm" className="gradient-bg text-white">
                      <ExternalLink className="h-4 w-4 mr-1" /> Push to Shopify
                    </Button>
                  )}
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
