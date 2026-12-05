# Cloudflare Workers 部署配置（Next.js 15）

本项目使用 `@opennextjs/cloudflare` 将 Next.js App Router 构建为 Cloudflare Worker。

## Workers Builds 构建设置

- Root directory：仓库根目录 `/`
- Build command：`npx opennextjs-cloudflare build`
- Production deploy command：`npx wrangler deploy`
- Preview command：`npx wrangler preview`（非 main 分支）
- Node.js：20 或更新的兼容版本
- Wrangler 配置：使用仓库根目录的 `wrangler.toml`

也可在本地执行 `npm run preview`，通过 Workers Preview 环境预览。Workers Preview 需要 Wrangler 4.135.0 或更新版本。

## 必需变量和密钥

构建变量（Build variables）：

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

运行时密钥（Runtime secrets）：

- `SUPABASE_SERVICE_ROLE_KEY`（Secret，绝不能公开）
- `ADMIN_ACCESS_PASSWORD`（设置一个强管理员密码）
- `ADMIN_SESSION_SECRET`（至少 32 个随机字符）

不要把 `SUPABASE_SERVICE_ROLE_KEY`、`ADMIN_ACCESS_PASSWORD` 或 `ADMIN_SESSION_SECRET` 写进仓库或 `NEXT_PUBLIC_` 变量。

## 后台安全

后台地址：`/admin`。未登录会跳转到 `/admin-login`。管理 API 的写入操作、文件上传和询价管理读取都需要有效管理员会话。

## 数据库

首次部署前，在 Supabase SQL Editor 执行 `supabase/schema.sql`（如果尚未执行）。确认 Supabase Storage 桶已按项目 schema 建立。
