"use client"
import { useEffect, useState } from "react"
import { Save } from "lucide-react"

export default function SettingsAdminPage() {
  const [form, setForm] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState("")

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(d => {
      if (d && !d.error) setForm(d)
      setLoading(false)
    })
  }, [])

  const handleSave = async () => {
    setSaving(true)
    setMsg("")
    try {
      const res = await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setMsg("保存成功")
    } catch (e: any) { setMsg(e.message) }
    finally { setSaving(false) }
  }

  if (loading) return <div className="text-center py-12 text-slate-400">加载中...</div>

  const field = (key: string, label: string, type = "text") => (
    <div>
      <label className="text-xs text-slate-500">{label}</label>
      {type === "textarea" ? (
        <textarea value={form[key] || ""} onChange={e => setForm({...form, [key]: e.target.value})} rows={3} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
      ) : (
        <input type={type} value={form[key] ?? ""} onChange={e => setForm({...form, [key]: type === "number" ? Number(e.target.value) : e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
      )}
    </div>
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">网站设置</h1>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#1e3a5f] hover:bg-[#2a4a75] text-white text-sm font-medium px-5 py-2.5 rounded-lg disabled:opacity-60">
          <Save className="w-4 h-4" /> {saving ? "保存中..." : "保存设置"}
        </button>
      </div>
      {msg && <div className={`mb-4 text-sm px-3 py-2 rounded-lg ${msg.includes("成功") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>{msg}</div>}
      <div className="bg-white border rounded-xl p-6 space-y-6">
        <div>
          <h2 className="font-semibold text-slate-700 mb-3">公司信息</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {field("company_name_zh", "公司名称（中文）")}
            {field("company_name_en", "公司名称（EN）")}
            {field("company_name_ru", "公司名称（RU）")}
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-slate-700 mb-3">联系方式</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {field("phone", "电话")}
            {field("email", "邮箱")}
            {field("whatsapp", "WhatsApp")}
            {field("address_zh", "地址（中文）")}
            {field("address_en", "地址（EN）")}
            {field("address_ru", "地址（RU）")}
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-slate-700 mb-3">统计数字</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {field("stat_countries", "服务国家", "number")}
            {field("stat_customers", "合作客户", "number")}
            {field("stat_products", "产品SKU", "number")}
            {field("stat_years", "出口年限", "number")}
          </div>
        </div>
        <div>
          <h2 className="font-semibold text-slate-700 mb-3">关于我们</h2>
          {field("about_zh", "中文介绍", "textarea")}
          {field("about_en", "English", "textarea")}
          {field("about_ru", "Русский", "textarea")}
        </div>
      </div>
    </div>
  )
}
