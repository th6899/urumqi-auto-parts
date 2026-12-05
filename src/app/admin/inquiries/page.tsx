"use client"

import { useEffect, useState } from "react"
import { MessageSquare, CheckCircle, Clock, XCircle } from "lucide-react"

interface Inquiry {
  id: string
  inquiry_no: string
  company_name: string | null
  contact_name: string
  email: string | null
  phone: string | null
  country: string | null
  message: string | null
  items: any[]
  status: string
  admin_note: string | null
  created_at: string
}

const statusMap: Record<string, { label: string; color: string }> = {
  pending: { label: "待处理", color: "bg-yellow-100 text-yellow-800" },
  processing: { label: "处理中", color: "bg-blue-100 text-blue-800" },
  replied: { label: "已回复", color: "bg-green-100 text-green-800" },
  closed: { label: "已关闭", color: "bg-slate-100 text-slate-600" },
}

export default function InquiriesAdminPage() {
  const [list, setList] = useState<Inquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("")
  const [selected, setSelected] = useState<Inquiry | null>(null)

  const fetchList = async () => {
    try {
      const url = filter ? `/api/inquiries?status=${filter}` : "/api/inquiries"
      const res = await fetch(url)
      const data = await res.json()
      if (Array.isArray(data)) setList(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setLoading(true)
    fetchList()
  }, [filter])

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch("/api/inquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      })
      fetchList()
      if (selected?.id === id) {
        setSelected({ ...selected, status })
      }
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">询价管理</h1>
        <div className="flex gap-2">
          {[
            { value: "", label: "全部" },
            { value: "pending", label: "待处理" },
            { value: "processing", label: "处理中" },
            { value: "replied", label: "已回复" },
            { value: "closed", label: "已关闭" },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`text-sm px-3 py-1.5 rounded-lg transition ${
                filter === f.value
                  ? "bg-[#1e3a5f] text-white"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">加载中...</div>
      ) : list.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400">暂无询价记录</p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-slate-600">询价单号</th>
                <th className="text-left px-4 py-3 font-medium text-slate-600">联系人</th>
                <th className="text-left px-4 py-3 font-medium text-slate-600">国家</th>
                <th className="text-left px-4 py-3 font-medium text-slate-600">状态</th>
                <th className="text-left px-4 py-3 font-medium text-slate-600">时间</th>
                <th className="text-left px-4 py-3 font-medium text-slate-600">操作</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{item.inquiry_no}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{item.contact_name}</div>
                    <div className="text-xs text-slate-400">{item.company_name}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{item.country || "-"}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${statusMap[item.status]?.color || ""}`}>
                      {statusMap[item.status]?.label || item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs">
                    {new Date(item.created_at).toLocaleString("zh-CN")}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setSelected(item)}
                      className="text-[#e85d04] text-xs font-medium hover:underline"
                    >
                      查看
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="font-semibold">询价详情 · {selected.inquiry_no}</h2>
              <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 text-xl">
                ×
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs text-slate-400">联系人</div>
                  <div className="font-medium">{selected.contact_name}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">公司</div>
                  <div>{selected.company_name || "-"}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">邮箱</div>
                  <div>{selected.email || "-"}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">电话</div>
                  <div>{selected.phone || "-"}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">国家</div>
                  <div>{selected.country || "-"}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">时间</div>
                  <div>{new Date(selected.created_at).toLocaleString("zh-CN")}</div>
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-1">留言内容</div>
                <div className="bg-slate-50 rounded-lg p-3 whitespace-pre-wrap">
                  {selected.message || "（无）"}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400 mb-2">更新状态</div>
                <div className="flex flex-wrap gap-2">
                  {["pending", "processing", "replied", "closed"].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selected.id, s)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition ${
                        selected.status === s
                          ? "bg-[#1e3a5f] text-white border-[#1e3a5f]"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {statusMap[s]?.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
