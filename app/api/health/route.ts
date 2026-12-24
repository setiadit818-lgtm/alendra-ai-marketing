import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    application: "ALENDRA AI MARKETING",
    stage: "foundation",
    timestamp: new Date().toISOString(),
  });
}