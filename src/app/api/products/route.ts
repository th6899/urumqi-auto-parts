import { NextRequest, NextResponse } from "next/server"
export const runtime = "edge";
import { createAdminClient } from "@/lib/supabase/admin"
import { slugify } from "@/lib/utils"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const q = searchParams.get("q")
    const category_id = searchParams.get("category_id")
    const brand_id = searchParams.get("brand_id")
    const featured = searchParams.get("featured")
    const admin = searchParams.get("admin") === "1"
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")
    const from = (page - 1) * limit
    const to = from + limit - 1

    const supabase = createAdminClient()
    let query = supabase
      .from("products")
      .select("*, category:categories(id,name_zh,name_en,slug), brand:brands(id,name_zh,name_en,slug,logo_url)", { count: "exact" })

    if (!admin) query = query.eq("is_active", true)
    if (q) {
      query = query.or(`name_zh.ilike.%${q}%,name_en.ilike.%${q}%,oem_code.ilike.%${q}%,product_code.ilike.%${q}%`)
    }
    if (category_id) query = query.eq("category_id", category_id)
    if (brand_id) query = query.eq("brand_id", brand_id)
    if (featured === "1") query = query.eq("is_featured", true)

    query = query.order("sort_order", { ascending: true }).order("created_at", { ascending: false }).range(from, to)

    const { data, error, count } = await query
    if (error) throw error
    return NextResponse.json({ data, total: count, page, limit })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const supabase = createAdminClient()
    const slug = body.slug || slugify(body.name_en || body.name_zh || `product-${Date.now()}`)

    const { data, error } = await supabase
      .from("products")
      .insert({
        category_id: body.category_id || null,
        brand_id: body.brand_id || null,
        name_zh: body.name_zh,
        name_en: body.name_en || body.name_zh,
        name_ru: body.name_ru || "",
        slug,
        oem_code: body.oem_code || null,
        product_code: body.product_code || null,
        description_zh: body.description_zh || null,
        description_en: body.description_en || null,
        description_ru: body.description_ru || null,
        specs: body.specs || {},
        applicable_models: body.applicable_models || [],
        images: body.images || [],
        cover_image: body.cover_image || (body.images?.[0] || null),
        price_range: body.price_range || null,
        stock_status: body.stock_status || "in_stock",
        is_featured: body.is_featured || false,
        is_active: body.is_active ?? true,
        sort_order: body.sort_order ?? 0,
      })
      .select()
      .single()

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
    const { data, error } = await supabase
      .from("products")
      .update({
        category_id: body.category_id,
        brand_id: body.brand_id,
        name_zh: body.name_zh,
        name_en: body.name_en,
        name_ru: body.name_ru,
        slug: body.slug,
        oem_code: body.oem_code,
        product_code: body.product_code,
        description_zh: body.description_zh,
        description_en: body.description_en,
        description_ru: body.description_ru,
        specs: body.specs,
        applicable_models: body.applicable_models,
        images: body.images,
        cover_image: body.cover_image,
        price_range: body.price_range,
        stock_status: body.stock_status,
        is_featured: body.is_featured,
        is_active: body.is_active,
        sort_order: body.sort_order,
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

export async function DELETE(request: NextRequest) {
  try {
    const id = new URL(request.url).searchParams.get("id")
    if (!id) return NextResponse.json({ error: "缺少 id" }, { status: 400 })
    const supabase = createAdminClient()
    const { error } = await supabase.from("products").delete().eq("id", id)
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
