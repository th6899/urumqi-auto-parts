import Link from "next/link"
import { Package, Image as ImageIcon, MessageSquare, Tags } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">仪表盘</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500">产品总数</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">0</div>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500">轮播图</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">0</div>
            </div>
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <ImageIcon className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500">待处理询价</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">0</div>
            </div>
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500">品牌数量</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">0</div>
            </div>
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <Tags className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h2 className="font-semibold text-slate-800 mb-4">快速入口</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link href="/admin/banners" className="border border-slate-200 rounded-lg p-4 text-center hover:border-orange-400 hover:bg-orange-50 transition">
            <div className="font-medium text-slate-700">管理轮播图</div>
            <div className="text-xs text-slate-400 mt-1">上传首页大图</div>
          </Link>
          <Link href="/admin/products" className="border border-slate-200 rounded-lg p-4 text-center hover:border-orange-400 hover:bg-orange-50 transition">
            <div className="font-medium text-slate-700">添加产品</div>
            <div className="text-xs text-slate-400 mt-1">录入新产品</div>
          </Link>
          <Link href="/admin/inquiries" className="border border-slate-200 rounded-lg p-4 text-center hover:border-orange-400 hover:bg-orange-50 transition">
            <div className="font-medium text-slate-700">查看询价</div>
            <div className="text-xs text-slate-400 mt-1">处理客户询价</div>
          </Link>
          <Link href="/admin/settings" className="border border-slate-200 rounded-lg p-4 text-center hover:border-orange-400 hover:bg-orange-50 transition">
            <div className="font-medium text-slate-700">网站设置</div>
            <div className="text-xs text-slate-400 mt-1">公司信息等</div>
          </Link>
        </div>
      </div>

      <div className="mt-6 text-sm text-slate-500 bg-blue-50 border border-blue-100 rounded-lg p-4">
        <strong>提示：</strong> 后台管理功能正在完善中。当前你可以先通过 Supabase 的 Table Editor 直接管理数据，后续我会把完整的可视化后台做出来。
      </div>
    </div>
  )
}
