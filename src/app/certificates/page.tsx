"use client"
import { useEffect, useState } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Link from "next/link"

export default function CertificatesPage() {
  const [list, setList] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/certificates").then(r => r.json()).then(d => {
      if (Array.isArray(d)) setList(d)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <div className="bg-[#1e3a5f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold">质量认证</h1>
          <p className="text-slate-300 mt-2 text-sm">质量体系与相关证书</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-12 flex-1">
        {loading ? (
          <div className="text-center py-16 text-slate-400">加载中...</div>
        ) : list.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-slate-500 mb-2">暂无证书</p>
            <Link href="/admin/certificates" className="inline-flex bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-6 py-2.5 rounded transition mt-4">去后台上传证书</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {list.map(item => (
              <div key={item.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition">
                <img src={item.image_url} alt={item.title_zh} className="w-full h-48 object-contain bg-slate-50 p-3" />
                <div className="p-3 text-center font-medium text-sm text-slate-800">{item.title_zh}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}
