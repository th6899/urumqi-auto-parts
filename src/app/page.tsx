import Link from "next/link"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Truck, Shield, Globe, Award } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />

      {/* Hero Banner */}
      <section className="relative bg-[#1e3a5f] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block bg-[#e85d04] text-white text-xs font-semibold px-3 py-1 rounded mb-4">
              中国重卡 · 轻卡零部件专业出口商
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              高品质卡车零部件<br />
              <span className="text-orange-400">出口中亚与俄罗斯</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              原厂件与售后件一站式供应，覆盖解放、东风、重汽、陕汽、福田等主流中国品牌，
              服务中亚五国及俄罗斯市场多年。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products"
                className="bg-[#e85d04] hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded transition shadow-lg shadow-orange-900/30"
              >
                浏览产品
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-3.5 rounded transition"
              >
                立即询价
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">15+</div>
              <div className="text-slate-500 text-sm mt-1">服务国家</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">500+</div>
              <div className="text-slate-500 text-sm mt-1">合作客户</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">8000+</div>
              <div className="text-slate-500 text-sm mt-1">产品SKU</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-[#1e3a5f]">12</div>
              <div className="text-slate-500 text-sm mt-1">年出口经验</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1e3a5f]">主要产品品类</h2>
          <p className="text-slate-500 mt-2">覆盖重卡与轻卡核心系统零部件</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: "发动机系统", en: "Engine System" },
            { name: "传动系统", en: "Transmission" },
            { name: "制动系统", en: "Brake System" },
            { name: "悬挂系统", en: "Suspension" },
            { name: "电气系统", en: "Electrical" },
            { name: "驾驶室件", en: "Cabin Parts" },
            { name: "冷却系统", en: "Cooling System" },
            { name: "滤清器", en: "Filters" },
          ].map((item) => (
            <Link
              key={item.name}
              href="/products"
              className="group bg-white border border-slate-200 rounded-lg p-6 text-center hover:border-[#e85d04] hover:shadow-md transition"
            >
              <div className="w-12 h-12 bg-slate-100 group-hover:bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-3 transition">
                <Truck className="w-6 h-6 text-[#1e3a5f] group-hover:text-[#e85d04] transition" />
              </div>
              <div className="font-semibold text-slate-800 group-hover:text-[#e85d04] transition">{item.name}</div>
              <div className="text-xs text-slate-400 mt-1">{item.en}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-[#1e3a5f] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">为什么选择我们</h2>
            <p className="text-slate-300 mt-2">专业、可靠、长期合作的中国零部件供应商</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <Shield className="w-10 h-10 text-orange-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">原厂 + 售后双供应</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                同时提供原厂件与高品质售后件，满足不同客户对价格与品质的需求。
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <Globe className="w-10 h-10 text-orange-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">深耕中亚与俄罗斯</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                多年服务中亚五国及俄罗斯市场，熟悉当地车型与客户采购习惯。
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <Award className="w-10 h-10 text-orange-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">质量可控可追溯</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                严格筛选供应商，支持OEM交叉参考，发货前质检，确保批次稳定。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-[#1e3a5f] to-[#2d4a6f] rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">准备好开始询价了吗？</h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            发送您的OEM号或产品需求，我们通常在24小时内回复报价与货期。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-[#e85d04] hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded transition"
            >
              提交询价
            </Link>
            <a
              href="https://wa.me/86xxxxxxxxxx"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3.5 rounded transition"
            >
              WhatsApp 咨询
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
