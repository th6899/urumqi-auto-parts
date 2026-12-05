"use client"
import { useEffect, useState } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"

export default function BrandsPage() {
  const [brands, setBrands] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/brands").then(r => r.json()).then(d => {
      if (Array.isArray(d)) setBrands(d)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <div className="bg-[#1e3a5f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold">品牌中心</h1>
          <p className="text-slate-300 mt-2 text-sm">中国主流重卡 / 轻卡品牌零部件供应</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12 flex-1">
        {loading ? (
          <div className="text-center py-16 text-slate-400">加载中...</div>
        ) : brands.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-slate-500 mb-2">暂无品牌数据</p>
            <p className="text-sm text-slate-400 mb-6">请在后台添加品牌并上传 Logo</p>
            <Link href="/admin/brands" className="inline-flex bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-6 py-2.5 rounded transition">去后台管理品牌</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brands.map(b => (
              <Link key={b.id} href={`/products?brand_id=${b.id}`} className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-md hover:border-orange-300 transition group">
                {b.logo_url ? (
                  <img src={b.logo_url} alt={b.name_zh} className="w-20 h-20 object-contain mx-auto mb-3" />
                ) : (
                  <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto mb-3 flex items-center justify-center text-slate-400 text-xl font-bold">{b.name_zh?.[0]}</div>
                )}
                <div className="font-semibold text-slate-800 group-hover:text-[#e85d04] transition">{b.name_zh}</div>
                {b.name_en && <div className="text-xs text-slate-400 mt-1">{b.name_en}</div>}
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
