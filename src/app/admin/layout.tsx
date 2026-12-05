import Link from "next/link"
import { LayoutDashboard, Image as ImageIcon, Package, Tags, Award, MessageSquare, Settings, LogOut, Layers } from "lucide-react"

const menuItems = [
  { href: "/admin", label: "仪表盘", icon: LayoutDashboard },
  { href: "/admin/banners", label: "轮播图管理", icon: ImageIcon },
  { href: "/admin/products", label: "产品管理", icon: Package },
  { href: "/admin/categories", label: "分类管理", icon: Layers },
  { href: "/admin/brands", label: "品牌管理", icon: Tags },
  { href: "/admin/certificates", label: "证书管理", icon: Award },
  { href: "/admin/inquiries", label: "询价管理", icon: MessageSquare },
  { href: "/admin/settings", label: "网站设置", icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className="w-64 bg-[#1e3a5f] text-white flex flex-col fixed h-full z-20">
        <div className="p-5 border-b border-white/10">
          <div className="font-bold text-lg">乌鲁木齐汽配</div>
          <div className="text-xs text-slate-300 mt-0.5">后台管理系统</div>
        </div>
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-200 hover:bg-white/10 hover:text-white transition">
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/10 hover:text-white transition">
            <LogOut className="w-4 h-4" /> 返回前台
          </Link>
        </div>
      </aside>
      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-slate-200 h-14 flex items-center px-6 sticky top-0 z-10">
          <div className="text-sm text-slate-500">后台管理</div>
        </header>
        <div className="p-6">{children}</div>
      </main>
    </div>
  )
}
