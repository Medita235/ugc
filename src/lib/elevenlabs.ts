import fs from "fs/promises"
import path from "path"
import { Readable } from "stream"

type VoiceMap = Record<string, string>

const VOICE_MAP: VoiceMap = {
  "voice-1": "pNInz6obpgDQGcFmaJgB",
  "voice-2": "EXAVITQu4vrCxn3V4uBY",
  "voice-3": "TxGEqnHWrfWFTfGW9XjX",
  "voice-4": "ODd5HKJ3NqenlbP3WpaA",
  "voice-5": "jsCqWAov0kPfjsY3l50X",
}

export async function generateVoiceover(
  script: string,
  voiceId: string,
): Promise<{ audioUrl: string | null; error: string | null }> {
  const apiKey = process.env.ELEVENLABS_API_KEY
  if (!apiKey) {
    return { audioUrl: null, error: "ELEVENLABS_API_KEY not set" }
  }

  const { ElevenLabsClient } = await import("elevenlabs")
  const client = new ElevenLabsClient({ apiKey })

  const elevenLabsVoiceId = VOICE_MAP[voiceId] || "pNInz6obpgDQGcFmaJgB"

  try {
    const audioStream = await client.textToSpeech.convert(elevenLabsVoiceId, {
      text: script,
      model_id: "eleven_multilingual_v2",
      output_format: "mp3_44100_128",
    })

    const chunks: Buffer[] = []
    for await (const chunk of audioStream as unknown as Readable) {
      chunks.push(Buffer.from(chunk))
    }
    const audioBuffer = Buffer.concat(chunks)

    const filename = `audio-${Date.now()}.mp3`
    const outputDir = path.join(process.cwd(), "public", "generated")
    await fs.mkdir(outputDir, { recursive: true })
    await fs.writeFile(path.join(outputDir, filename), audioBuffer)

    return { audioUrl: `/generated/${filename}`, error: null }
  } catch (err) {
    console.error("ElevenLabs TTS error:", err)
    return { audioUrl: null, error: "Voiceover generation failed" }
  }
}
