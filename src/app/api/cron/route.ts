import { NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization")
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  // In production: query DB for routines due to run and queue them
  return NextResponse.json({
    processed: 0,
    queued: [],
    timestamp: new Date().toISOString(),
  })
}
