# Cloudflare Pages 部署配置

## 构建设置（在 Cloudflare Pages 里填这些）

| 项目 | 值 |
|------|-----|
| Framework preset | None / 其他 |
| Build command | `npx @cloudflare/next-on-pages@1` |
| Build output directory | `.vercel/output/static` |
| Root directory | `/`（留空） |
| Node version | `20` |

## 环境变量（必须添加）

```
NEXT_PUBLIC_SUPABASE_URL = https://rjvxgicjunyiakgtioxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = （你的 publishable key）
SUPABASE_SERVICE_ROLE_KEY = （你的 secret key）
NODE_VERSION = 20
```

## 兼容性标志

在 Settings → Functions → Compatibility flags 添加：
`nodejs_compat`

## 部署命令不要用 wrangler deploy

如果当前设置了 Deploy command 为 `npx wrangler deploy`，请**删掉**它。
Pages 项目只需要 Build command，不需要单独的 deploy command。
