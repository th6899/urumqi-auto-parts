# 乌鲁木齐汽配公司官网

中国重卡 / 轻卡零部件专业出口网站  
目标市场：中亚五国 + 俄罗斯  
技术栈：Next.js 15 + TypeScript + Tailwind CSS + Supabase

## 快速开始

### 1. 安装依赖
```bash
npm install --legacy-peer-deps
```

### 2. 环境变量
已配置 `.env.local`（请勿提交到 Git）

### 3. 本地运行
```bash
npm run dev
```
打开 http://localhost:3000

### 4. 数据库
已在 Supabase 执行 schema.sql

### 5. Storage 存储桶（必须手动创建）
在 Supabase → Storage → New bucket，创建以下 **public** 桶：

| Bucket 名称   | Public | 用途         |
|---------------|--------|--------------|
| banners       | Yes    | 首页轮播图   |
| products      | Yes    | 产品图片     |
| brands        | Yes    | 品牌 Logo    |
| certificates  | Yes    | 证书图片     |
| posts         | Yes    | 新闻封面     |
| general       | Yes    | 其他图片     |

每个桶创建后，进入该桶 → Policies → 添加策略允许公开读取（SELECT）。

## 项目结构

```
src/
  app/              # 页面
  components/       # 组件
  lib/              # 工具 & Supabase 客户端
  types/            # TypeScript 类型
supabase/
  schema.sql        # 数据库结构
```

## 后续开发计划

- [x] 项目初始化
- [x] 数据库表结构
- [x] 首页专业工业风格
- [ ] 多语言（中/英/俄）
- [ ] 产品列表 + 筛选 + 搜索
- [ ] 询价清单功能
- [ ] 后台管理系统（/admin）
- [ ] 图片上传
- [ ] 联系表单
