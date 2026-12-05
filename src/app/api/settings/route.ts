import { NextRequest, NextResponse } from "next/server"
export const runtime = "edge";
import { createAdminClient } from "@/lib/supabase/admin"

export async function GET() {
  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).single()
    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const supabase = createAdminClient()
    const { data, error } = await supabase.from("site_settings").update({
      ...body,
      id: 1,
      updated_at: new Date().toISOString(),
    }).eq("id", 1).select().single()
    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
