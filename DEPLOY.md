# 部署到 Cloudflare Pages

## 方式一：通过 GitHub（推荐）

### 1. 创建 GitHub 仓库
1. 登录 https://github.com （账号 th6899）
2. 点击 New repository
3. 名称：`urumqi-auto-parts`
4. 设为 Private 或 Public
5. 创建

### 2. 上传代码
因为你没有本地开发环境，用 GitHub 网页上传：
1. 进入仓库 → 点击 "uploading an existing file"
2. 把解压后的项目**所有文件和文件夹**拖进去（不要上传 node_modules）
3. 提交

或者用 GitHub Desktop / 手机端上传。

### 3. 连接 Cloudflare Pages
1. 登录 Cloudflare Dashboard
2. 左侧 Workers & Pages → Create → Pages → Connect to Git
3. 授权 GitHub，选择 `urumqi-auto-parts` 仓库
4. 构建设置：
   - Framework preset: **Next.js**
   - Build command: `npx @cloudflare/next-on-pages@1` 或 `npm run build`
   - Build output: `.vercel/output/static` （如果用 next-on-pages）
   
   **更简单的方式（推荐）：**
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `.next`
   
   如果 Cloudflare 对 Next.js 完整支持有问题，可用：
   - Build command: `npx @cloudflare/next-on-pages@1`
   - Output: `.vercel/output/static`

5. Environment variables（环境变量）添加：
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://rjvxgicjunyiakgtioxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = （你的 publishable key）
   SUPABASE_SERVICE_ROLE_KEY = （你的 secret key）
   NODE_VERSION = 20
   ```

6. 保存并部署

### 4. 绑定域名
部署成功后，在 Pages 项目 → Custom domains → 添加你的域名。

---

## 部署后你需要做的

1. 打开后台 `/admin`
2. 添加分类、品牌
3. 上传轮播图
4. 添加产品
5. 填写网站设置（电话、地址等）

前台会自动显示你添加的内容。
