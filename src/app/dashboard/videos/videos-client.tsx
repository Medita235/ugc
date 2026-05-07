"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Video, Play, Download, Sparkles, Mic, Wand2, Clock } from "lucide-react"
import { AI_ACTORS, AI_VOICES } from "@/lib/constants"
import Link from "next/link"

const demoVideos = [
  { id: 1, title: "Kitchen Gadget Pro", status: "completed", duration: "45s", actor: "Mia", created: "2 hours ago" },
  { id: 2, title: "Fitness Tracker Plus", status: "completed", duration: "55s", actor: "Alex", created: "1 day ago" },
  { id: 3, title: "Pet Grooming Kit", status: "processing", duration: "60s", actor: "Emma", created: "Just now" },
  { id: 4, title: "LED Face Mask", status: "completed", duration: "40s", actor: "Sophia", created: "3 days ago" },
]

export function VideosClient() {
  const [productUrl, setProductUrl] = useState("")
  const [script, setScript] = useState("")
  const [selectedActor, setSelectedActor] = useState("actor-6")
  const [selectedVoice, setSelectedVoice] = useState("voice-1")
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    if (!generating) return
    const id = setTimeout(() => setGenerating(false), 3000)
    return () => clearTimeout(id)
  }, [generating])

  const autoGenerateScript = useCallback(() => {
    setScript(
      "Hey everyone! I just found this amazing product and I had to share it with you. [Product Name] is an absolute game-changer. Check this out — [demonstrate key feature]. I've been using it for [timeframe] and I'm honestly blown away. The quality is incredible, and the price? You won't believe it. Click the link below to grab yours — trust me, you won't regret it!"
    )
  }, [])

  const handleGenerate = () => {
    if (!productUrl || !script) return
    setGenerating(true)
  }

  const actor = AI_ACTORS.find((a) => a.id === selectedActor)
  const voice = AI_VOICES.find((v) => v.id === selectedVoice)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Video Studio</h1>
        <p className="text-sm text-muted-foreground">Generate hyper-realistic UGC video ads with AI actors in under 90 seconds.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Product Details</h3>
              <div className="flex gap-3">
                <Input
                  placeholder="https://mystore.com/products/example"
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline" onClick={() => setProductUrl("https://example.com/products/kitchen-gadget-pro")}>
                  Use Example
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Script</h3>
                <Button variant="outline" size="sm" onClick={autoGenerateScript} className="gap-2">
                  <Wand2 className="h-4 w-4" /> Auto-Generate
                </Button>
              </div>
              <Textarea
                placeholder="Write your ad script or click Auto-Generate..."
                className="min-h-[120px]"
                value={script}
                onChange={(e) => setScript(e.target.value)}
              />
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" /> Optimal length: 40-60 seconds (80-150 words)
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">AI Actor</h3>
              <div className="grid grid-cols-5 gap-2" role="listbox" aria-label="Select AI actor">
                {AI_ACTORS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedActor(a.id)}
                    role="option"
                    aria-selected={selectedActor === a.id}
                    className={`rounded-lg border p-2 text-center transition-all ${
                      selectedActor === a.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border/50 hover:border-primary/30"
                    }`}
                  >
                    <div className="mx-auto mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-muted text-lg">
                      {a.name[0]}
                    </div>
                    <div className="text-xs font-medium">{a.name}</div>
                    <div className="text-[10px] text-muted-foreground capitalize">{a.style}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">Voice</h3>
              <div className="grid grid-cols-5 gap-2" role="listbox" aria-label="Select AI voice">
                {AI_VOICES.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVoice(v.id)}
                    role="option"
                    aria-selected={selectedVoice === v.id}
                    className={`rounded-lg border p-2 text-center transition-all ${
                      selectedVoice === v.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border/50 hover:border-primary/30"
                    }`}
                  >
                    <div className="mb-1 flex items-center justify-center gap-1">
                      <Mic className={`h-4 w-4 ${selectedVoice === v.id ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="text-xs font-medium">{v.name}</div>
                    <div className="text-[10px] text-muted-foreground">{v.accent}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="w-full gradient-bg text-white gap-2"
            disabled={!productUrl || !script || generating}
            onClick={handleGenerate}
          >
            {generating ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Generating your video... (10 credits)
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" /> Generate Video (10 credits)
              </>
            )}
          </Button>

          {generating && (
            <Card className="border-primary/30">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <span className="text-muted-foreground">Analyzing product...</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-muted-foreground">Generating actor video...</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="h-2 w-2 rounded-full bg-muted" />
                    <span className="text-muted-foreground">Rendering final output...</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <div className="aspect-[9/16] rounded-lg bg-muted flex items-center justify-center mb-3">
                {generating ? (
                  <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                    <p className="mt-2 text-sm text-muted-foreground">Generating...</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Video className="mx-auto h-12 w-12 text-muted-foreground/50" />
                    <p className="mt-2 text-sm text-muted-foreground">Preview will appear here</p>
                  </div>
                )}
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Actor</span>
                  <span className="font-medium">{actor?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Voice</span>
                  <span className="font-medium">{voice?.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">~45 seconds</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Quality</span>
                  <span className="font-medium">1080p HD</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Cost</span>
                  <span className="font-medium text-primary">10 credits</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-2">
              <h4 className="text-sm font-semibold">Quick Actions</h4>
              <Link href="/dashboard/stores">
                <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                  Build Matching Store
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Your Videos</h3>
            <Badge variant="secondary">{demoVideos.length} total</Badge>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {demoVideos.map((v) => (
              <Card key={v.id} className="group hover:border-primary/30 transition-all">
                <CardContent className="p-0">
                  <div className="aspect-[9/16] bg-muted rounded-t-xl flex items-center justify-center relative">
                    <Play className="h-8 w-8 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                    {v.status === "processing" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/60 rounded-t-xl">
                        <div className="text-center">
                          <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                          <p className="mt-1 text-xs text-muted-foreground">Processing...</p>
                        </div>
                      </div>
                    )}
                    <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-white">
                      {v.duration}
                    </span>
                  </div>
                  <div className="p-3 space-y-1">
                    <Link href={`/dashboard/videos/${v.id}`} className="text-sm font-medium line-clamp-1 hover:text-primary transition-colors">
                      {v.title}
                    </Link>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{v.actor}</span>
                      <span>{v.created}</span>
                    </div>
                    <div className="flex gap-1 pt-1">
                      {v.status === "completed" ? (
                        <>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                            <Download className="h-3 w-3" />
                          </Button>
                        </>
                      ) : (
                        <Badge variant="warning" className="text-[10px]">Processing</Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
