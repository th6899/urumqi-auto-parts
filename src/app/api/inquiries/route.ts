import { NextRequest, NextResponse } from "next/server"
export const runtime = "edge";
import { createAdminClient } from "@/lib/supabase/admin"
import { generateInquiryNo } from "@/lib/utils"

// GET - 获取询价列表（后台用）
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    const supabase = createAdminClient()
    let query = supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false })

    if (status) {
      query = query.eq("status", status)
    }

    const { data, error } = await query
    if (error) throw error
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// POST - 提交询价（前台用）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.contact_name) {
      return NextResponse.json({ error: "联系人姓名必填" }, { status: 400 })
    }

    const supabase = createAdminClient()
    const inquiryNo = generateInquiryNo()

    const { data, error } = await supabase
      .from("inquiries")
      .insert({
        inquiry_no: inquiryNo,
        company_name: body.company_name || null,
        contact_name: body.contact_name,
        email: body.email || null,
        phone: body.phone || null,
        country: body.country || null,
        message: body.message || null,
        items: body.items || [],
        status: "pending",
      })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ success: true, inquiry_no: inquiryNo, data })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

// PUT - 更新询价状态（后台用）
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    if (!body.id) {
      return NextResponse.json({ error: "缺少 id" }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { data, error } = await supabase
      .from("inquiries")
      .update({
        status: body.status,
        admin_note: body.admin_note,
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
