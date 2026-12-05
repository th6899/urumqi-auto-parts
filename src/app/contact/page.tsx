"use client"

import { useState } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Phone, Mail, MapPin, Send } from "lucide-react"

export default function ContactPage() {
  const [form, setForm] = useState({
    company_name: "",
    contact_name: "",
    email: "",
    phone: "",
    country: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [inquiryNo, setInquiryNo] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      
      if (!res.ok) throw new Error(data.error || "提交失败")
      
      setSuccess(true)
      setInquiryNo(data.inquiry_no || "")
      setForm({
        company_name: "",
        contact_name: "",
        email: "",
        phone: "",
        country: "",
        message: "",
      })
    } catch (err: any) {
      setError(err.message || "提交失败，请稍后重试或直接联系我们")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <div className="bg-[#1e3a5f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold">联系我们</h1>
          <p className="text-slate-300 mt-2 text-sm">发送询价需求，我们通常在 24 小时内回复</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 flex-1">
        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <h2 className="font-semibold text-slate-800 text-lg mb-5">联系方式</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">电话</div>
                    <div className="font-medium text-slate-800">+86 XXX XXXX XXXX</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">邮箱</div>
                    <div className="font-medium text-slate-800">info@urumqi-autoparts.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">地址</div>
                    <div className="font-medium text-slate-800">中国 · 新疆乌鲁木齐</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1e3a5f] text-white rounded-xl p-6">
              <h3 className="font-semibold mb-2">WhatsApp 快速咨询</h3>
              <p className="text-slate-300 text-sm mb-4">直接发送 OEM 号或产品需求，更快获得回复</p>
              <a
                href="https://wa.me/86xxxxxxxxxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-2.5 rounded transition"
              >
                打开 WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-sm">
              <h2 className="font-semibold text-slate-800 text-lg mb-6">发送询价 / 留言</h2>
              
              {success ? (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-6 text-center">
                  <div className="text-lg font-medium mb-2">提交成功！</div>
                  {inquiryNo && (
                    <p className="text-sm mb-1">询价单号：<strong>{inquiryNo}</strong></p>
                  )}
                  <p className="text-sm">我们已收到您的信息，会尽快与您联系。</p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-4 text-sm text-green-700 underline"
                  >
                    继续提交
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">公司名称</label>
                      <input
                        type="text"
                        value={form.company_name}
                        onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                        placeholder="您的公司名称"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">联系人 <span className="text-red-500">*</span></label>
                      <input
                        type="text"
                        required
                        value={form.contact_name}
                        onChange={(e) => setForm({ ...form, contact_name: e.target.value })}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                        placeholder="您的姓名"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">邮箱</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">电话 / WhatsApp</label>
                      <input
                        type="text"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                        placeholder="+86 / +7 ..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">国家 / 地区</label>
                    <input
                      type="text"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                      placeholder="例如：哈萨克斯坦 / 俄罗斯 / 乌兹别克斯坦"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">询价内容 / 留言 <span className="text-red-500">*</span></label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent resize-none"
                      placeholder="请填写 OEM 号、产品名称、数量、目标车型等需求..."
                    />
                  </div>

                  {error && (
                    <div className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#e85d04] hover:bg-orange-600 disabled:opacity-60 text-white font-medium py-3 rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    {loading ? "提交中..." : "提交询价"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
