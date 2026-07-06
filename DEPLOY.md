# ===== Shining Pearl 网站部署指南 =====

## 第一步：创建 Supabase 数据库

1. 打开 https://supabase.com → 注册/登录
2. 点击 "New Project"
   - Name: shining-pearl
   - Database Password: 记下来
   - Region: 选 Middle East (Saudi Arabia) 如果有，或选 Singapore
3. 等待 1-2 分钟创建完成
4. 进入 SQL Editor → 复制 supabase-schema.sql 全部内容 → 运行
5. 左侧 Storage → Create a new bucket → 名称: uploads → Public bucket
6. 项目设置 → API → 复制 Project URL 和 anon public key

## 第二步：创建 GitHub 仓库

1. 打开 https://github.com → 登录
2. 点 "+" → New repository
   - Repository name: shining-pearl-website
   - Private 或 Public 都可以
   - 不要勾选任何初始化选项
3. 创建后，复制显示的 git 命令（ssh 或 https 都可以）

## 第三步：上传代码到 GitHub

在你自己电脑的终端中运行：

git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/你的用户名/shining-pearl-website.git
git push -u origin main

## 第四步：部署到 Vercel

1. 打开 https://vercel.com → 用 GitHub 账号登录
2. "Add New Project" → Import GitHub Repository
3. 选择 shining-pearl-website
4. 在 Environment Variables 中添加：
   - ADMIN_PASSWORD = 你自己设置的密码
   - SUPABASE_URL = 从 Supabase 复制的 Project URL
   - SUPABASE_ANON_KEY = 从 Supabase 复制的 anon public key
5. 点击 Deploy
6. 等待 2-3 分钟部署完成
7. Vercel 会给你一个域名（如 shining-pearl.vercel.app）

## 第五步：配置自定义域名（可选）

1. Vercel 项目 → Settings → Domains
2. 输入你的域名（如 shiningpearl.com）
3. 按提示配置 DNS

## 本地运行命令

npm install
npm run dev     # 开发模式，http://localhost:3000
npm run build   # 构建
npm start       # 生产模式

## 管理员登录

后台地址: /admin/login
默认密码: admin123（在环境变量 ADMIN_PASSWORD 中修改）
