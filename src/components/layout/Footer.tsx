import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#e85d04] rounded flex items-center justify-center text-white font-bold text-sm">
                UA
              </div>
              <span className="text-white font-semibold">乌鲁木齐汽配</span>
            </div>
            <p className="text-sm leading-relaxed">
              中国重卡与轻卡零部件专业出口商，原厂件与售后件一站式供应，服务中亚五国及俄罗斯市场。
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition">产品中心</Link></li>
              <li><Link href="/brands" className="hover:text-white transition">品牌中心</Link></li>
              <li><Link href="/about" className="hover:text-white transition">关于我们</Link></li>
              <li><Link href="/certificates" className="hover:text-white transition">质量认证</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">联系我们</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">产品分类</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products?cat=engine" className="hover:text-white transition">发动机系统</Link></li>
              <li><Link href="/products?cat=brake" className="hover:text-white transition">制动系统</Link></li>
              <li><Link href="/products?cat=suspension" className="hover:text-white transition">悬挂系统</Link></li>
              <li><Link href="/products?cat=electrical" className="hover:text-white transition">电气系统</Link></li>
              <li><Link href="/products?cat=cabin" className="hover:text-white transition">驾驶室件</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">联系方式</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>中国 · 新疆乌鲁木齐</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+86 XXX XXXX XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                <span>info@urumqi-autoparts.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} 乌鲁木齐汽配公司 Urumqi Auto Parts Company. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
