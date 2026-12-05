import { NextRequest, NextResponse } from "next/server"
export const runtime = "edge";
import { createAdminClient } from "@/lib/supabase/admin"

// GET - 获取所有轮播图
export async function GET() {
  try {
    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from("banners")
      .select("*")
      .order("sort_order", { ascending: true })

    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST - 新增轮播图
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const supabase = createAdminClient()

    const { data, error } = await supabase
      .from("banners")
      .insert({
        title_zh: body.title_zh || null,
        title_en: body.title_en || null,
        title_ru: body.title_ru || null,
        subtitle_zh: body.subtitle_zh || null,
        subtitle_en: body.subtitle_en || null,
        subtitle_ru: body.subtitle_ru || null,
        image_url: body.image_url,
        link_url: body.link_url || null,
        button_text_zh: body.button_text_zh || null,
        button_text_en: body.button_text_en || null,
        button_text_ru: body.button_text_ru || null,
        sort_order: body.sort_order ?? 0,
        is_active: body.is_active ?? true,
      })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// PUT - 更新轮播图
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    if (!body.id) {
      return NextResponse.json({ error: "缺少 id" }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from("banners")
      .update({
        title_zh: body.title_zh,
        title_en: body.title_en,
        title_ru: body.title_ru,
        subtitle_zh: body.subtitle_zh,
        subtitle_en: body.subtitle_en,
        subtitle_ru: body.subtitle_ru,
        image_url: body.image_url,
        link_url: body.link_url,
        button_text_zh: body.button_text_zh,
        button_text_en: body.button_text_en,
        button_text_ru: body.button_text_ru,
        sort_order: body.sort_order,
        is_active: body.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// DELETE - 删除轮播图
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")
    if (!id) {
      return NextResponse.json({ error: "缺少 id" }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { error } = await supabase.from("banners").delete().eq("id", id)

    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
