export const runtime = "edge";

import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null
    const bucket = (formData.get("bucket") as string) || "general"

    if (!file) {
      return NextResponse.json({ error: "没有文件" }, { status: 400 })
    }

    const allowedBuckets = ["banners", "products", "brands", "certificates", "posts", "general"]
    if (!allowedBuckets.includes(bucket)) {
      return NextResponse.json({ error: "无效的存储桶" }, { status: 400 })
    }

    const ext = file.name.split(".").pop() || "jpg"
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const arrayBuffer = await file.arrayBuffer()

    const supabase = createAdminClient()
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, arrayBuffer, {
        contentType: file.type || "image/jpeg",
        upsert: false,
      })

    if (error) {
      console.error("Upload error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(data.path)

    return NextResponse.json({
      path: data.path,
      url: urlData.publicUrl,
    })
  } catch (err: any) {
    console.error(err)
    return NextResponse.json({ error: err.message || "上传失败" }, { status: 500 })
  }
}
