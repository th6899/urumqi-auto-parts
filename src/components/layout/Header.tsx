"use client"

import Link from "next/link"
import { useState } from "react"
import { Phone, Mail, Menu, X } from "lucide-react"

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { href: "/", label: "首页" },
    { href: "/products", label: "产品中心" },
    { href: "/brands", label: "品牌" },
    { href: "/about", label: "关于我们" },
    { href: "/certificates", label: "质量认证" },
    { href: "/contact", label: "联系我们" },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#1e3a5f] text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              +86 XXX XXXX XXXX
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              info@urumqi-autoparts.com
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="opacity-80 hidden md:inline">中亚 · 俄罗斯专业出口</span>
            <div className="flex gap-2 text-xs">
              <button className="hover:text-orange-400 transition font-medium">中文</button>
              <span className="opacity-40">|</span>
              <button className="hover:text-orange-400 transition">EN</button>
              <span className="opacity-40">|</span>
              <button className="hover:text-orange-400 transition">RU</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1e3a5f] rounded flex items-center justify-center text-white font-bold text-lg">
              UA
            </div>
            <div>
              <div className="font-bold text-[#1e3a5f] text-lg leading-tight">乌鲁木齐汽配</div>
              <div className="text-xs text-slate-500 leading-tight">Urumqi Auto Parts</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#e85d04] transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/inquiry"
              className="hidden sm:inline-flex items-center gap-2 bg-[#e85d04] hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded transition"
            >
              询价清单
              <span className="bg-white text-[#e85d04] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <button
              className="lg:hidden p-2 text-slate-600"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white">
            <nav className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-50 hover:text-[#e85d04] transition"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/inquiry"
                className="block px-3 py-2.5 rounded-lg bg-[#e85d04] text-white text-center mt-2"
                onClick={() => setMobileOpen(false)}
              >
                询价清单
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
