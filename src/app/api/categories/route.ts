import { NextRequest, NextResponse } from "next/server"
export const runtime = "edge";
import { createAdminClient } from "@/lib/supabase/admin"
import { slugify } from "@/lib/utils"

export async function GET(request: NextRequest) {
  try {
    const admin = new URL(request.url).searchParams.get("admin") === "1"
    const supabase = createAdminClient()
    let query = supabase.from("categories").select("*").order("sort_order", { ascending: true })
    if (!admin) query = query.eq("is_active", true)
    const { data, error } = await query
    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const supabase = createAdminClient()
    const slug = body.slug || slugify(body.name_en || body.name_zh)
    const { data, error } = await supabase.from("categories").insert({
      parent_id: body.parent_id || null,
      name_zh: body.name_zh,
      name_en: body.name_en || body.name_zh,
      name_ru: body.name_ru || "",
      slug,
      description_zh: body.description_zh || null,
      description_en: body.description_en || null,
      description_ru: body.description_ru || null,
      image_url: body.image_url || null,
      sort_order: body.sort_order ?? 0,
      is_active: body.is_active ?? true,
    }).select().single()
    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    if (!body.id) return NextResponse.json({ error: "缺少 id" }, { status: 400 })
    const supabase = createAdminClient()
    const { data, error } = await supabase.from("categories").update({
      parent_id: body.parent_id,
      name_zh: body.name_zh,
      name_en: body.name_en,
      name_ru: body.name_ru,
      slug: body.slug,
      description_zh: body.description_zh,
      description_en: body.description_en,
      description_ru: body.description_ru,
      image_url: body.image_url,
      sort_order: body.sort_order,
      is_active: body.is_active,
      updated_at: new Date().toISOString(),
    }).eq("id", body.id).select().single()
    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = new URL(request.url).searchParams.get("id")
    if (!id) return NextResponse.json({ error: "缺少 id" }, { status: 400 })
    const supabase = createAdminClient()
    const { error } = await supabase.from("categories").delete().eq("id", id)
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
