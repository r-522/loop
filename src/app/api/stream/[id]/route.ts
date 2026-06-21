import { NextRequest } from "next/server"
import Anthropic from "@anthropic-ai/sdk"
import { mockRoutines } from "@/lib/mock-data"

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const routine = mockRoutines.find((r) => r.id === id)

  if (!routine) {
    return new Response(JSON.stringify({ error: "Routine not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    })
  }

  const body = await req.json().catch(() => ({}))
  const variables: Record<string, string> =
    (body as { variables?: Record<string, string> }).variables ?? {}

  let prompt = routine.prompt
  for (const [key, value] of Object.entries(variables)) {
    prompt = prompt.replaceAll(`{{${key}}}`, value)
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const apiStream = await client.messages.stream({
          model: routine.model,
          max_tokens: routine.maxTokens,
          temperature: routine.temperature,
          system: routine.systemPrompt,
          messages: [{ role: "user", content: prompt }],
        })

        for await (const chunk of apiStream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ text: chunk.delta.text })}\n\n`
              )
            )
          }
        }

        const msg = await apiStream.finalMessage()
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ done: true, usage: msg.usage })}\n\n`
          )
        )
      } catch (e) {
        const err = e instanceof Error ? e.message : "Unknown error"
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: err })}\n\n`)
        )
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
