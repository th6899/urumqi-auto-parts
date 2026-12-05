import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { Shield, Globe, Award, Truck } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <div className="bg-[#1e3a5f] text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold">关于我们</h1>
          <p className="text-slate-300 mt-2 text-sm">乌鲁木齐汽配公司 · 中国卡车零部件专业出口商</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 flex-1">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-xl font-bold text-[#1e3a5f] mb-4">公司简介</h2>
            <div className="text-slate-600 leading-relaxed space-y-4">
              <p>
                乌鲁木齐汽配公司是一家专注于中国品牌重卡与轻型卡车零部件出口的外贸企业，
                主要服务中亚五国（哈萨克斯坦、乌兹别克斯坦、吉尔吉斯斯坦、塔吉克斯坦、土库曼斯坦）
                以及俄罗斯市场。
              </p>
              <p>
                我们同时供应原厂件与高品质售后件，覆盖发动机、传动、制动、
                悬挂、电气、驾驶室等核心系统，支持 OEM 交叉参考，帮助海外客户高效匹配所需零件。
              </p>
              <p>
                凭借对中亚与俄罗斯车型市场的深入了解，以及稳定的供应链与质检流程，
                我们致力于成为客户长期可靠的中国零部件合作伙伴。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">15+</div>
              <div className="text-sm text-slate-500 mt-1">服务国家</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">500+</div>
              <div className="text-sm text-slate-500 mt-1">合作客户</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">8000+</div>
              <div className="text-sm text-slate-500 mt-1">产品 SKU</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-[#1e3a5f]">12</div>
              <div className="text-sm text-slate-500 mt-1">年出口经验</div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-xl font-bold text-[#1e3a5f] mb-6 text-center">我们的优势</h2>
          <div className="grid md:grid-cols-4 gap-5">
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <Truck className="w-8 h-8 text-[#e85d04] mx-auto mb-3" />
              <h3 className="font-semibold text-slate-800 mb-1">专注卡车配件</h3>
              <p className="text-sm text-slate-500">重卡 + 轻卡全品类覆盖</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <Shield className="w-8 h-8 text-[#e85d04] mx-auto mb-3" />
              <h3 className="font-semibold text-slate-800 mb-1">原厂+售后双供</h3>
              <p className="text-sm text-slate-500">满足不同预算与品质需求</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <Globe className="w-8 h-8 text-[#e85d04] mx-auto mb-3" />
              <h3 className="font-semibold text-slate-800 mb-1">深耕中亚俄罗斯</h3>
              <p className="text-sm text-slate-500">熟悉当地车型与采购习惯</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-center">
              <Award className="w-8 h-8 text-[#e85d04] mx-auto mb-3" />
              <h3 className="font-semibold text-slate-800 mb-1">质量可控</h3>
              <p className="text-sm text-slate-500">发货前质检，支持追溯</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
