import Link from "next/link";
import {
  LayoutDashboard, Image as ImageIcon, Package, Tags, Award,
  MessageSquare, Settings, Layers, ExternalLink,
} from "lucide-react";
import LogoutButton from "@/components/admin/LogoutButton";

const menuItems = [
  { href: "/admin", label: "仪表盘", icon: LayoutDashboard },
  { href: "/admin/banners", label: "轮播图管理", icon: ImageIcon },
  { href: "/admin/products", label: "产品管理", icon: Package },
  { href: "/admin/categories", label: "分类管理", icon: Layers },
  { href: "/admin/brands", label: "品牌管理", icon: Tags },
  { href: "/admin/certificates", label: "证书管理", icon: Award },
  { href: "/admin/inquiries", label: "询价管理", icon: MessageSquare },
  { href: "/admin/settings", label: "网站设置", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      <aside className="hidden h-screen w-64 shrink-0 flex-col bg-[#1e3a5f] text-white md:sticky md:top-0 md:flex">
        <div className="border-b border-white/10 p-5">
          <div className="text-lg font-bold">乌鲁木齐汽配</div>
          <div className="mt-0.5 text-xs text-slate-300">后台管理系统</div>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white">
              <item.icon className="h-4 w-4" /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-3">
          <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
            <ExternalLink className="h-4 w-4" /> 返回前台
          </Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
          <div className="flex h-14 items-center justify-between px-4 md:px-6">
            <div className="text-sm font-medium text-slate-600">后台管理</div>
            <Link href="/" className="text-sm text-slate-500 hover:text-orange-600 md:hidden">返回前台</Link>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden">
            {menuItems.map((item) => (
              <Link key={item.href} href={item.href} className="flex shrink-0 items-center gap-1.5 rounded-md bg-slate-100 px-3 py-2 text-xs text-slate-700 hover:bg-orange-50 hover:text-orange-700">
                <item.icon className="h-3.5 w-3.5" /> {item.label}
              </Link>
            ))}
            <span className="shrink-0"><LogoutButton /></span>
          </nav>
        </header>
        <div className="p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}
