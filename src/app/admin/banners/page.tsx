"use client"

import { useEffect, useState, useRef } from "react"
import { Plus, Trash2, Edit2, Upload, Save, X, GripVertical, Eye, EyeOff } from "lucide-react"

interface Banner {
  id: string
  title_zh: string | null
  title_en: string | null
  title_ru: string | null
  subtitle_zh: string | null
  subtitle_en: string | null
  subtitle_ru: string | null
  image_url: string
  link_url: string | null
  button_text_zh: string | null
  button_text_en: string | null
  button_text_ru: string | null
  sort_order: number
  is_active: boolean
}

const emptyForm = {
  title_zh: "",
  title_en: "",
  title_ru: "",
  subtitle_zh: "",
  subtitle_en: "",
  subtitle_ru: "",
  image_url: "",
  link_url: "",
  button_text_zh: "",
  button_text_en: "",
  button_text_ru: "",
  sort_order: 0,
  is_active: true,
}

export default function BannersAdminPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchBanners = async () => {
    try {
      const res = await fetch("/api/banners")
      const data = await res.json()
      if (Array.isArray(data)) setBanners(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBanners()
  }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError("")
    try {
      const fd = new FormData()
      fd.append("file", file)
      fd.append("bucket", "banners")

      const res = await fetch("/api/upload", { method: "POST", body: fd })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || "上传失败")
      setForm((prev) => ({ ...prev, image_url: data.url }))
    } catch (err: any) {
      setError(err.message)
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ""
    }
  }

  const openCreate = () => {
    setEditingId(null)
    setForm({ ...emptyForm, sort_order: banners.length })
    setShowForm(true)
    setError("")
  }

  const openEdit = (b: Banner) => {
    setEditingId(b.id)
    setForm({
      title_zh: b.title_zh || "",
      title_en: b.title_en || "",
      title_ru: b.title_ru || "",
      subtitle_zh: b.subtitle_zh || "",
      subtitle_en: b.subtitle_en || "",
      subtitle_ru: b.subtitle_ru || "",
      image_url: b.image_url,
      link_url: b.link_url || "",
      button_text_zh: b.button_text_zh || "",
      button_text_en: b.button_text_en || "",
      button_text_ru: b.button_text_ru || "",
      sort_order: b.sort_order,
      is_active: b.is_active,
    })
    setShowForm(true)
    setError("")
  }

  const handleSave = async () => {
    if (!form.image_url) {
      setError("请先上传图片")
      return
    }

    setSaving(true)
    setError("")
    try {
      const method = editingId ? "PUT" : "POST"
      const body = editingId ? { ...form, id: editingId } : form

      const res = await fetch("/api/banners", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "保存失败")

      setShowForm(false)
      fetchBanners()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除这张轮播图吗？")) return
    try {
      const res = await fetch(`/api/banners?id=${id}`, { method: "DELETE" })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error)
      }
      fetchBanners()
    } catch (err: any) {
      alert(err.message)
    }
  }

  const toggleActive = async (b: Banner) => {
    try {
      await fetch("/api/banners", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...b, is_active: !b.is_active }),
      })
      fetchBanners()
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">轮播图管理</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
        >
          <Plus className="w-4 h-4" />
          新增轮播图
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-lg">{editingId ? "编辑轮播图" : "新增轮播图"}</h2>
              <button onClick={() => setShowForm(false)} className="p-1 hover:bg-slate-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">轮播图片 *</label>
                {form.image_url ? (
                  <div className="relative">
                    <img src={form.image_url} alt="" className="w-full h-40 object-cover rounded-lg border" />
                    <button
                      onClick={() => setForm({ ...form, image_url: "" })}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full hover:bg-red-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="border-2 border-dashed border-slate-200 rounded-lg h-40 flex flex-col items-center justify-center cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition"
                  >
                    <Upload className="w-8 h-8 text-slate-400 mb-2" />
                    <span className="text-sm text-slate-500">
                      {uploading ? "上传中..." : "点击上传图片（建议 1920×600）"}
                    </span>
                  </div>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </div>

              {/* Titles */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">标题（中文）</label>
                  <input
                    value={form.title_zh}
                    onChange={(e) => setForm({ ...form, title_zh: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">标题（English）</label>
                  <input
                    value={form.title_en}
                    onChange={(e) => setForm({ ...form, title_en: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">标题（Русский）</label>
                  <input
                    value={form.title_ru}
                    onChange={(e) => setForm({ ...form, title_ru: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>

              {/* Subtitles */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">副标题（中文）</label>
                  <input
                    value={form.subtitle_zh}
                    onChange={(e) => setForm({ ...form, subtitle_zh: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">副标题（EN）</label>
                  <input
                    value={form.subtitle_en}
                    onChange={(e) => setForm({ ...form, subtitle_en: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">副标题（RU）</label>
                  <input
                    value={form.subtitle_ru}
                    onChange={(e) => setForm({ ...form, subtitle_ru: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">链接地址</label>
                  <input
                    value={form.link_url}
                    onChange={(e) => setForm({ ...form, link_url: e.target.value })}
                    placeholder="/products 或 https://..."
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">排序（数字越小越靠前）</label>
                  <input
                    type="number"
                    value={form.sort_order}
                    onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="rounded"
                />
                <label htmlFor="is_active" className="text-sm text-slate-700">启用显示</label>
              </div>

              {error && (
                <div className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 p-5 border-t border-slate-100">
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                disabled={saving || uploading}
                className="flex items-center gap-2 bg-[#1e3a5f] hover:bg-[#2a4a75] disabled:opacity-60 text-white text-sm font-medium px-5 py-2 rounded-lg transition"
              >
                <Save className="w-4 h-4" />
                {saving ? "保存中..." : "保存"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="text-center py-12 text-slate-400">加载中...</div>
      ) : banners.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-slate-400 mb-4">暂无轮播图</p>
          <button
            onClick={openCreate}
            className="text-[#e85d04] text-sm font-medium hover:underline"
          >
            点击添加第一张
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {banners.map((b) => (
            <div
              key={b.id}
              className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 shadow-sm"
            >
              <GripVertical className="w-5 h-5 text-slate-300 shrink-0" />
              <img
                src={b.image_url}
                alt=""
                className="w-32 h-16 object-cover rounded-lg border shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-800 truncate">
                  {b.title_zh || b.title_en || "（无标题）"}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  排序: {b.sort_order} · {b.is_active ? "已启用" : "已禁用"}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => toggleActive(b)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition"
                  title={b.is_active ? "禁用" : "启用"}
                >
                  {b.is_active ? (
                    <Eye className="w-4 h-4 text-green-600" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                <button
                  onClick={() => openEdit(b)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition"
                >
                  <Edit2 className="w-4 h-4 text-slate-600" />
                </button>
                <button
                  onClick={() => handleDelete(b.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
