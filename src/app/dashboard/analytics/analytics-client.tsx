"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, DollarSign, ShoppingCart, Eye, MousePointerClick, ArrowUp, ArrowDown } from "lucide-react"

const kpiData = [
  { label: "Total Revenue", value: "$4,280", change: "+12.3%", trend: "up" as const, icon: DollarSign },
  { label: "Total Orders", value: "187", change: "+8.1%", trend: "up" as const, icon: ShoppingCart },
  { label: "Ad Impressions", value: "128.4K", change: "+23.5%", trend: "up" as const, icon: Eye },
  { label: "Click-Through Rate", value: "3.2%", change: "-0.4%", trend: "down" as const, icon: MousePointerClick },
]

const adPerformance = [
  { name: "Kitchen Gadget Pro", impressions: "45.2K", clicks: "1,890", ctr: "4.2%", spend: "$320", revenue: "$1,240", roas: "3.9x" },
  { name: "Fitness Tracker Plus", impressions: "38.1K", clicks: "1,120", ctr: "2.9%", spend: "$280", revenue: "$890", roas: "3.2x" },
  { name: "LED Face Mask", impressions: "28.7K", clicks: "780", ctr: "2.7%", spend: "$210", revenue: "$620", roas: "3.0x" },
  { name: "Pet Grooming Kit", impressions: "16.3K", clicks: "340", ctr: "2.1%", spend: "$150", revenue: "$280", roas: "1.9x" },
]

export function AnalyticsClient() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-sm text-muted-foreground">Track your store performance, ad metrics, and revenue in one place.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  <p className="text-2xl font-bold">{kpi.value}</p>
                  <div className={`flex items-center gap-1 text-xs ${kpi.trend === "up" ? "text-success" : "text-destructive"}`}>
                    {kpi.trend === "up" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                    {kpi.change}
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <kpi.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="ads">
        <TabsList>
          <TabsTrigger value="ads" className="gap-2"><Eye className="h-4 w-4" /> Ad Performance</TabsTrigger>
          <TabsTrigger value="revenue" className="gap-2"><DollarSign className="h-4 w-4" /> Revenue</TabsTrigger>
          <TabsTrigger value="products" className="gap-2"><ShoppingCart className="h-4 w-4" /> Products</TabsTrigger>
        </TabsList>

        <TabsContent value="ads" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ad Campaign Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 font-medium">Campaign</th>
                      <th className="text-right py-3 font-medium">Impressions</th>
                      <th className="text-right py-3 font-medium">Clicks</th>
                      <th className="text-right py-3 font-medium">CTR</th>
                      <th className="text-right py-3 font-medium">Spend</th>
                      <th className="text-right py-3 font-medium">Revenue</th>
                      <th className="text-right py-3 font-medium">ROAS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adPerformance.map((ad) => (
                      <tr key={ad.name} className="border-b border-border/30 hover:bg-muted/30">
                        <td className="py-3 font-medium">{ad.name}</td>
                        <td className="py-3 text-right text-muted-foreground">{ad.impressions}</td>
                        <td className="py-3 text-right text-muted-foreground">{ad.clicks}</td>
                        <td className="py-3 text-right">{ad.ctr}</td>
                        <td className="py-3 text-right text-muted-foreground">{ad.spend}</td>
                        <td className="py-3 text-right font-medium text-success">{ad.revenue}</td>
                        <td className="py-3 text-right">
                          <Badge variant={parseFloat(ad.roas) >= 3 ? "success" : "warning"}>{ad.roas}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center text-sm text-muted-foreground">
              <BarChart3 className="mx-auto h-8 w-8 mb-2 text-muted-foreground/50" />
              <p>Connect your Shopify + Facebook Ads accounts to see real-time analytics.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue">
          <Card>
            <CardContent className="p-6 text-center text-sm text-muted-foreground">
              <TrendingUp className="mx-auto h-8 w-8 mb-2 text-muted-foreground/50" />
              <p>Revenue chart will appear here when you connect your store.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products">
          <Card>
            <CardContent className="p-6 text-center text-sm text-muted-foreground">
              <ShoppingCart className="mx-auto h-8 w-8 mb-2 text-muted-foreground/50" />
              <p>Product performance tracking coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
