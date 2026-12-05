"use client"

import { useEffect, useState, useRef } from "react"
import { Plus, Trash2, Edit2, Upload, Save, X, Search } from "lucide-react"

interface Product {
  id: string
  name_zh: string
  name_en: string
  name_ru: string
  slug: string
  oem_code: string | null
  product_code: string | null
  description_zh: string | null
  cover_image: string | null
  images: string[]
  category_id: string | null
  brand_id: string | null
  stock_status: string
  is_featured: boolean
  is_active: boolean
  sort_order: number
  applicable_models: string[] | null
  category?: any
  brand?: any
}

const empty = {
  name_zh: "", name_en: "", name_ru: "", slug: "",
  oem_code: "", product_code: "", description_zh: "",
  cover_image: "", images: [] as string[],
  category_id: "", brand_id: "",
  stock_status: "in_stock", is_featured: false, is_active: true,
  sort_order: 0, applicable_models: "" as any,
}

export default function ProductsAdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(empty)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  const [q, setQ] = useState("")
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchAll = async () => {
    try {
      const [p, c, b] = await Promise.all([
        fetch("/api/products?admin=1&limit=100").then(r => r.json()),
        fetch("/api/categories?admin=1").then(r => r.json()),
        fetch("/api/brands?admin=1").then(r => r.json()),
      ])
      if (p.data) setProducts(p.data)
      if (Array.isArray(c)) setCategories(c)
      if (Array.isArray(b)) setBrands(b)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchAll() }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files?.length) return
    setUploading(true)
    try {
      const urls: string[] = []
      for (const file of Array.from(files)) {
        const fd = new FormData()
        fd.append("file", file)
        fd.append("bucket", "products")
        const res = await fetch("/api/upload", { method: "POST", body: fd })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        urls.push(data.url)
      }
      setForm(prev => ({
        ...prev,
        images: [...prev.images, ...urls],
        cover_image: prev.cover_image || urls[0],
      }))
    } catch (err: any) { setError(err.message) }
    finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ""
    }
  }

  const openCreate = () => {
    setEditingId(null)
    setForm(empty)
    setShowForm(true)
    setError("")
  }

  const openEdit = (p: Product) => {
    setEditingId(p.id)
    setForm({
      name_zh: p.name_zh || "",
      name_en: p.name_en || "",
      name_ru: p.name_ru || "",
      slug: p.slug || "",
      oem_code: p.oem_code || "",
      product_code: p.product_code || "",
      description_zh: p.description_zh || "",
      cover_image: p.cover_image || "",
      images: p.images || [],
      category_id: p.category_id || "",
      brand_id: p.brand_id || "",
      stock_status: p.stock_status || "in_stock",
      is_featured: p.is_featured,
      is_active: p.is_active,
      sort_order: p.sort_order,
      applicable_models: (p.applicable_models || []).join(", "),
    })
    setShowForm(true)
    setError("")
  }

  const handleSave = async () => {
    if (!form.name_zh) { setError("产品名称必填"); return }
    setSaving(true)
    setError("")
    try {
      const payload = {
        ...form,
        category_id: form.category_id || null,
        brand_id: form.brand_id || null,
        applicable_models: typeof form.applicable_models === "string"
          ? form.applicable_models.split(",").map((s: string) => s.trim()).filter(Boolean)
          : form.applicable_models,
        id: editingId,
      }
      const res = await fetch("/api/products", {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setShowForm(false)
      fetchAll()
    } catch (err: any) { setError(err.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("确定删除该产品？")) return
    await fetch(`/api/products?id=${id}`, { method: "DELETE" })
    fetchAll()
  }

  const filtered = q
    ? products.filter(p =>
        p.name_zh?.includes(q) || p.oem_code?.includes(q) || p.product_code?.includes(q)
      )
    : products

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">产品管理</h1>
        <button onClick={openCreate} className="flex items-center gap-2 bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg">
          <Plus className="w-4 h-4" /> 新增产品
        </button>
      </div>

      <div className="mb-4 relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="搜索名称/OEM/编码" className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm" />
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="font-semibold text-lg">{editingId ? "编辑产品" : "新增产品"}</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-500">名称（中文）*</label>
                  <input value={form.name_zh} onChange={e => setForm({...form, name_zh: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">名称（EN）</label>
                  <input value={form.name_en} onChange={e => setForm({...form, name_en: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">名称（RU）</label>
                  <input value={form.name_ru} onChange={e => setForm({...form, name_ru: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500">OEM 号</label>
                  <input value={form.oem_code} onChange={e => setForm({...form, oem_code: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">产品编码</label>
                  <input value={form.product_code} onChange={e => setForm({...form, product_code: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-500">分类</label>
                  <select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1">
                    <option value="">选择分类</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name_zh}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500">品牌</label>
                  <select value={form.brand_id} onChange={e => setForm({...form, brand_id: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1">
                    <option value="">选择品牌</option>
                    {brands.map(b => <option key={b.id} value={b.id}>{b.name_zh}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-500">适用车型（逗号分隔）</label>
                <input value={form.applicable_models} onChange={e => setForm({...form, applicable_models: e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" placeholder="解放J6, 东风天龙..." />
              </div>
              <div>
                <label className="text-xs text-slate-500">描述</label>
                <textarea value={form.description_zh} onChange={e => setForm({...form, description_zh: e.target.value})} rows={3} className="w-full border rounded-lg px-3 py-2 text-sm mt-1" />
              </div>
              <div>
                <label className="text-xs text-slate-500">产品图片</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {form.images.map((url, i) => (
                    <div key={i} className="relative w-20 h-20">
                      <img src={url} className="w-full h-full object-cover rounded border" />
                      <button onClick={() => setForm({...form, images: form.images.filter((_, j) => j !== i), cover_image: form.cover_image === url ? (form.images[0] || "") : form.cover_image})} className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs">×</button>
                    </div>
                  ))}
                  <div onClick={() => fileRef.current?.click()} className="w-20 h-20 border-2 border-dashed rounded flex items-center justify-center cursor-pointer hover:border-orange-400">
                    <Upload className="w-5 h-5 text-slate-400" />
                  </div>
                </div>
                <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleUpload} />
                {uploading && <p className="text-xs text-slate-400 mt-1">上传中...</p>}
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})} /> 推荐</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={e => setForm({...form, is_active: e.target.checked})} /> 上架</label>
              </div>
              {error && <div className="text-red-600 text-sm bg-red-50 p-2 rounded">{error}</div>}
            </div>
            <div className="flex justify-end gap-3 p-5 border-t">
              <button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm text-slate-600">取消</button>
              <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 bg-[#1e3a5f] text-white text-sm px-5 py-2 rounded-lg disabled:opacity-60">
                <Save className="w-4 h-4" /> {saving ? "保存中..." : "保存"}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="text-center py-12 text-slate-400">加载中...</div> : filtered.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center text-slate-400">暂无产品，点击上方新增</div>
      ) : (
        <div className="bg-white border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="text-left px-4 py-3">产品</th>
                <th className="text-left px-4 py-3">OEM</th>
                <th className="text-left px-4 py-3">分类/品牌</th>
                <th className="text-left px-4 py-3">状态</th>
                <th className="text-left px-4 py-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {p.cover_image ? <img src={p.cover_image} className="w-12 h-12 object-cover rounded border" /> : <div className="w-12 h-12 bg-slate-100 rounded" />}
                      <div>
                        <div className="font-medium">{p.name_zh}</div>
                        <div className="text-xs text-slate-400">{p.product_code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{p.oem_code || "-"}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {p.category?.name_zh || "-"} / {p.brand?.name_zh || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.is_active ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                      {p.is_active ? "上架" : "下架"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-slate-100 rounded"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(p.id)} className="p-1.5 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4 text-red-500" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
