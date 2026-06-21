import { NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

export async function POST(req: NextRequest) {
  const secret = process.env.WEBHOOK_SECRET
  const signature = req.headers.get("x-loop-signature")

  if (secret && !signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 401 })
  }

  const body = await req.json().catch(() => null)
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const { routineId, variables } = body as {
    routineId?: string
    variables?: Record<string, string>
  }

  if (!routineId) {
    return NextResponse.json({ error: "routineId required" }, { status: 400 })
  }

  const executionId = `exec_${Date.now()}`

  return NextResponse.json({
    executionId,
    status: "queued",
    routineId,
    variables: variables ?? {},
    queuedAt: new Date().toISOString(),
  })
}
