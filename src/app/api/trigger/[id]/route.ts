import { NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const apiKey = req.headers.get("x-api-key")

  if (!apiKey || apiKey !== process.env.LOOP_API_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = await req.json().catch(() => ({}))
  const executionId = `exec_${Date.now()}`

  return NextResponse.json({
    executionId,
    status: "queued",
    routineId: id,
    variables: (body as Record<string, unknown>).variables ?? {},
    triggeredAt: new Date().toISOString(),
  })
}
