"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Download, ArrowLeft, Share2, Sparkles } from "lucide-react"
import Link from "next/link"
import { use } from "react"

const videoData: Record<string, { title: string; status: string; duration: number; actor: string; voice: string; resolution: string; script: string }> = {
  "1": { title: "Kitchen Gadget Pro", status: "completed", duration: 45, actor: "Mia", voice: "Sarah (American)", resolution: "1080p", script: "Hey everyone! I just found this amazing kitchen gadget and I had to share it with you. This portable blender is an absolute game-changer. Check this out — it blends anything in seconds. I've been using it for two weeks and I'm honestly blown away. The quality is incredible, and the price? You won't believe it. Click the link below to grab yours!" },
  "2": { title: "Fitness Tracker Plus", status: "completed", duration: 55, actor: "Alex", voice: "James (American)", resolution: "1080p", script: "Check out this fitness tracker that changed my workout routine completely. The battery lasts 14 days, the sleep tracking is spot-on, and the price is unbeatable for what you get." },
}

export function VideoDetailClient() {
  const params = use(Promise.resolve({ id: "1" }))
  const id = params.id
  const video = videoData[id] || { title: "Unknown Video", status: "unknown", duration: 0, actor: "-", voice: "-", resolution: "-", script: "No script available." }

  return (
    <div className="space-y-6">
      <Link href="/dashboard/videos" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to Videos
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="aspect-video rounded-xl bg-muted flex items-center justify-center">
            <div className="text-center">
              <Play className="mx-auto h-16 w-16 text-muted-foreground/50" />
              <p className="mt-2 text-sm text-muted-foreground">Video preview (ID: {id})</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-4 space-y-3">
              <h3 className="font-semibold">{video.title}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={video.status === "completed" ? "success" : "secondary"}>{video.status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span>{video.duration}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Actor</span>
                  <span>{video.actor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Voice</span>
                  <span>{video.voice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Resolution</span>
                  <span>{video.resolution}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button className="flex-1 gradient-bg text-white gap-2">
                  <Download className="h-4 w-4" /> Download
                </Button>
                <Button variant="outline" className="gap-2">
                  <Share2 className="h-4 w-4" /> Share
                </Button>
              </div>
              <Link href="/dashboard/stores">
                <Button variant="outline" className="w-full gap-2">
                  <Sparkles className="h-4 w-4" /> Build Store from This Video
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h4 className="text-sm font-semibold mb-2">Script</h4>
              <p className="text-sm text-muted-foreground">{video.script}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
