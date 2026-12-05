"use client"
import { useEffect, useState } from "react"
import { Plus, Trash2, Edit2, Save, X } from "lucide-react"

export default function CategoriesAdminPage() {
  const [list, setList] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ name_zh: "", name_en: "", name_ru: "", sort_order: 0, is_active: true })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const fetchList = async () => {
    const res = await fetch("/api/categories?admin=1")
    const data = await res.json()
    if (Array.isArray(data)) setList(data)
    setLoading(false)
  }
  useEffect(() => { fetchList() }, [])

  const openCreate = () => { setEditingId(null); setForm({ name_zh: "", name_en: "", name_ru: "", sort_order: list.length, is_active: true }); setShowForm(true); setError("") }
  const openEdit = (item: any) => { setEditingId(item.id); setForm({ name_zh: item.name_zh, name_en: item.name_en, name_ru: item.name_ru || "", sort_order: item.sort_order, is_active: item.is_active }); setShowForm(true); setError("") }

  const handleSave = async () => {
    if (!form.name_zh) { setError("名称必填"); return }
    setSaving(true)
    try {
      const res = await fetch("/api/categories", { method: editingId ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: editingId }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setShowForm(false); fetchList()
    } catch (e: any) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除？")) return
    await fetch(`/api/categories?id=${id}`, { method: "DELETE" })
    fetchList()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">分类管理</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg"><Plus className="w-4 h-4" /> 新增分类</button>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b"><h2 className="font-semibold">{editingId ? "编辑" : "新增"}分类</h2><button onClick={() => setShowForm(false)}><X className="w-5 h-5" /></button></div>
            <div className="p-5 space-y-3">
              <div><label className="text-xs text-slate-500">中文名称 *</label><input value={form.name_zh} onChange={e => setForm({...form, name_zh: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">English</label><input value={form.name_en} onChange={e => setForm({...form, name_en: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">Русский</label><input value={form.name_ru} onChange={e => setForm({...form, name_ru: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <div><label className="text-xs text-slate-500">排序</label><input type="number" value={form.sort_order} onChange={e => setForm({...form, sort_order: Number(e.target.value)})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" /></div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> 启用</label>
              {error && <div className="text-red-600 text-sm">{error}</div>}
            </div>
            <div className="flex justify-end gap-3 p-5 border-t">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm">取消</button>
              <button onClick={handleSave} disabled={saving} className="bg-[#1e3a5f] text-white text-sm px-5 py-2 rounded-lg flex items-center gap-2"><Save className="w-4 h-4" />保存</button>
            </div>
          </div>
        </div>
      )}
      {loading ? <div className="text-center py-12 text-slate-400">加载中...</div> : list.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center text-slate-400">暂无分类</div>
      ) : (
        <div className="bg-white border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b"><tr><th className="text-left px-4 py-3">名称</th><th className="text-left px-4 py-3">排序</th><th className="text-left px-4 py-3">状态</th><th className="text-left px-4 py-3">操作</th></tr></thead>
            <tbody>{list.map(item => (
              <tr key={item.id} className="border-b hover:bg-slate-50">
                <td className="px-4 py-3 font-medium">{item.name_zh} <span className="text-xs text-slate-400 ml-2">{item.name_en}</span></td>
                <td className="px-4 py-3">{item.sort_order}</td>
                <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${item.is_active ? "bg-green-100 text-green-700" : "bg-slate-100"}`}>{item.is_active ? "启用" : "禁用"}</span></td>
                <td className="px-4 py-3">
                  <button onClick={() => openEdit(item)} className="p-1.5 hover:bg-slate-100 rounded"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-1.5 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4 text-red-500" /></button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  )
}
