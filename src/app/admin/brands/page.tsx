"use client"
import { useEffect, useState, useRef } from "react"
import { Plus, Trash2, Edit2, Save, X, Upload } from "lucide-react"

export default function BrandsAdminPage() {
  const [list, setList] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ name_zh: "", name_en: "", name_ru: "", logo_url: "", description_zh: "", sort_order: 0, is_active: true })
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchList = async () => {
    const res = await fetch("/api/brands?admin=1")
    const data = await res.json()
    if (Array.isArray(data)) setList(data)
    setLoading(false)
  }
  useEffect(() => { fetchList() }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append("file", file)
      fd.append("bucket", "brands")
      const res = await fetch("/api/upload", { method: "POST", body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setForm(prev => ({ ...prev, logo_url: data.url }))
    } catch (err: any) { setError(err.message) }
    finally { setUploading(false) }
  }

  const openCreate = () => { setEditingId(null); setForm({ name_zh: "", name_en: "", name_ru: "", logo_url: "", description_zh: "", sort_order: list.length, is_active: true }); setShowForm(true); setError("") }
  const openEdit = (item: any) => { setEditingId(item.id); setForm({ name_zh: item.name_zh, name_en: item.name_en, name_ru: item.name_ru || "", logo_url: item.logo_url || "", description_zh: item.description_zh || "", sort_order: item.sort_order, is_active: item.is_active }); setShowForm(true); setError("") }

  const handleSave = async () => {
    if (!form.name_zh) { setError("名称必填"); return }
    setSaving(true)
    try {
      const res = await fetch("/api/brands", { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: editingId }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setShowForm(false); fetchList()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除？")) return
    await fetch(`/api/brands?id=${id}`, { method: "DELETE" })
    fetchList()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">品牌管理</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg"><Plus className="w-4 h-4" /> 新增品牌</button>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b"><h2 className="font-semibold">{editingId ? "编辑" : "新增"}品牌</h2><button onClick={() => setShowForm(false)}><X className="w-5 h-5" /></button></div>
            <div className="p-5 space-y-3">
              <div>
                <label className="text-xs text-slate-500">Logo</label>
                {form.logo_url ? (
                  <div className="relative w-24 h-24 mt-1"><img src={form.logo_url} className="w-full h-full object-contain border rounded" /><button onClick={() => setForm({...form, logo_url: ""})} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs">×</button></div>
                ) : (
                  <div onClick={() => fileRef.current?.click()} className="w-24 h-24 border-2 border-dashed rounded flex items-center justify-center cursor-pointer mt-1 hover:border-orange-400"><Upload className="w-5 h-5 text-slate-400" /></div>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </div>
              <div><label className="text-xs text-slate-500">中文名称 *</label><input value={form.name_zh} onChange={e => setForm({...form, name_zh: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">English</label><input value={form.name_en} onChange={e => setForm({...form, name_en: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">Русский</label><input value={form.name_ru} onChange={e => setForm({...form, name_ru: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">简介</label><textarea value={form.description_zh} onChange={e => setForm({...form, description_zh: e.target.value})} rows={2} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">排序</label><input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: Number(e.target.value)})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> 启用</label>
              {error && <div className="text-red-600 text-sm">{error}</div>}
            </div>
            <div className="flex justify-end gap-3 p-5 border-t">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm">取消</button>
              <button onClick={handleSave} disabled={saving || uploading} className="bg-[#1e3a5f] text-white text-sm px-5 py-2 rounded-lg flex items-center gap-2"><Save className="w-4 h-4" />保存</button>
            </div>
          </div>
        </div>
      )}
      {loading ? <div className="text-center py-12 text-slate-400">加载中...</div> : list.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center text-slate-400">暂无品牌</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {list.map(item => (
            <div key={item.id} className="bg-white border rounded-xl p-4 flex flex-col items-center text-center">
              {item.logo_url ? <img src={item.logo_url} className="w-16 h-16 object-contain mb-2" /> : <div className="w-16 h-16 bg-slate-100 rounded mb-2" />}
              <div className="font-medium text-sm">{item.name_zh}</div>
              <div className="text-xs text-slate-400">{item.name_en}</div>
              <div className="flex gap-1 mt-3">
                <button onClick={() => openEdit(item)} className="p-1.5 hover:bg-slate-100 rounded"><Edit2 className="w-3.5 h-3.5" /></button>
                <button onClick={() => handleDelete(item.id)} className="p-1.5 hover:bg-red-50 rounded"><Trash2 className="w-3.5 h-3.5 text-red-500" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
