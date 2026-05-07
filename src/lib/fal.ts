export async function generateVideo(
  prompt: string,
  productImageUrl?: string | null,
): Promise<{ videoUrl: string | null; error: string | null; duration: number | null }> {
  const apiKey = process.env.FAL_API_KEY
  if (!apiKey) {
    return { videoUrl: null, error: "FAL_API_KEY not set", duration: null }
  }

  const { fal } = await import("@fal-ai/client")
  fal.config({ credentials: apiKey })

  const models = [
    "fal-ai/luma-dream-machine",
    "fal-ai/runway-gen3/turbo/image-to-video",
    "fal-ai/minimax-video",
  ]

  for (const modelId of models) {
    try {
      const input: Record<string, unknown> = { prompt }

      if (modelId === "fal-ai/luma-dream-machine") {
        input.aspect_ratio = "9:16"
      }
      if (modelId === "fal-ai/luma-dream-machine" && productImageUrl) {
        input.image_url = productImageUrl
      }

      const result = await fal.run(modelId, { input })
      const data = result?.data as Record<string, unknown> | undefined

      const videoUrl: string | undefined =
        (data && typeof data.video === "object" && data.video !== null
          ? (data.video as Record<string, unknown>).url
          : undefined) as string | undefined ??
        (data?.video_url as string | undefined) ??
        undefined

      if (videoUrl) {
        return { videoUrl, error: null, duration: 30 }
      }
    } catch (err) {
      console.warn(`Fal.ai model ${modelId} failed:`, (err as Error).message)
      continue
    }
  }

  return { videoUrl: null, error: "All video models failed", duration: null }
}
