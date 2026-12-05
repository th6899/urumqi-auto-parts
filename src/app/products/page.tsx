"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Search, Plus } from "lucide-react"

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [brandId, setBrandId] = useState("")
  const [total, setTotal] = useState(0)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (q) params.set("q", q)
      if (categoryId) params.set("category_id", categoryId)
      if (brandId) params.set("brand_id", brandId)
      params.set("limit", "24")
      const res = await fetch(`/api/products?${params}`)
      const data = await res.json()
      setProducts(data.data || [])
      setTotal(data.total || 0)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    fetch("/api/categories").then(r => r.json()).then(d => Array.isArray(d) && setCategories(d))
    fetch("/api/brands").then(r => r.json()).then(d => Array.isArray(d) && setBrands(d))
  }, [])

  useEffect(() => { fetchProducts() }, [categoryId, brandId])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchProducts()
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <div className="bg-[#1e3a5f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold">产品中心</h1>
          <p className="text-slate-300 mt-2 text-sm">重卡 / 轻卡零部件 · 原厂件与售后件</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex-1">
        <form onSubmit={handleSearch} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input value={q} onChange={e => setQ(e.target.value)} type="text" placeholder="搜索 OEM号 / 产品名称 / 产品编码" className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <select value={brandId} onChange={e => setBrandId(e.target.value)} className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-600">
              <option value="">全部品牌</option>
              {brands.map(b => <option key={b.id} value={b.id}>{b.name_zh}</option>)}
            </select>
            <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-600">
              <option value="">全部分类</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name_zh}</option>)}
            </select>
            <button type="submit" className="bg-[#1e3a5f] hover:bg-[#2a4a75] text-white text-sm font-medium rounded-lg py-2.5 transition">搜索产品</button>
          </div>
        </form>

        {loading ? (
          <div className="text-center py-16 text-slate-400">加载中...</div>
        ) : products.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <div className="text-slate-400 text-lg mb-2">暂无产品数据</div>
            <p className="text-slate-400 text-sm mb-6">请先在后台添加分类、品牌和产品</p>
            <Link href="/admin/products" className="inline-flex bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-6 py-2.5 rounded transition">去后台添加产品</Link>
          </div>
        ) : (
          <>
            <div className="text-sm text-slate-500 mb-4">共 {total} 个产品</div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map(p => (
                <div key={p.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition group">
                  <div className="aspect-square bg-slate-50 relative">
                    {p.cover_image ? (
                      <img src={p.cover_image} alt={p.name_zh} className="w-full h-full object-contain p-2" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 text-sm">暂无图片</div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-slate-800 text-sm line-clamp-2 mb-1">{p.name_zh}</h3>
                    {p.oem_code && <div className="text-xs text-slate-400 font-mono mb-1">OEM: {p.oem_code}</div>}
                    <div className="text-xs text-slate-400 mb-3">
                      {p.brand?.name_zh && <span>{p.brand.name_zh}</span>}
                      {p.category?.name_zh && <span> · {p.category.name_zh}</span>}
                    </div>
                    <Link href="/contact" className="flex items-center justify-center gap-1 w-full bg-[#e85d04] hover:bg-orange-600 text-white text-xs font-medium py-2 rounded transition">
                      <Plus className="w-3.5 h-3.5" /> 询价
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  )
}
