# 部署指南 / Deploy Guide

本地代码已提交到 git（`main` 分支）。接下来需要你在本机完成 **GitHub 登录** 和 **Render 连接**（各只需做一次）。

---

## 第一步：推送到 GitHub

### 1. 登录 GitHub CLI（终端里执行一次）

```bash
gh auth login
```

按提示选择：

- GitHub.com
- HTTPS
- Login with a web browser（浏览器授权）

### 2. 创建仓库并推送

```bash
cd /Users/chigga/外贸/rubberlining-web

# 创建公开仓库并推送（仓库名可改）
gh repo create rubberlining-web --public --source=. --remote=origin --push
```

若 GitHub 上已有同名仓库，改用：

```bash
git remote add origin https://github.com/你的用户名/rubberlining-web.git
git push -u origin main
```

---

## 第二步：部署到 Render

### 方式 A：Blueprint（推荐，已写好 render.yaml）

1. 打开 https://dashboard.render.com/
2. 登录 / 注册（可用 GitHub 账号）
3. **New +** → **Blueprint**
4. 连接刚推送的 `rubberlining-web` 仓库
5. Render 会自动读取 [`render.yaml`](render.yaml)
6. 在环境变量里设置：
   - **`NEXT_PUBLIC_SITE_URL`** = 部署后的地址，例如  
     `https://rubberlining-web.onrender.com`  
     （先留空也可以，部署完成后再改并 Redeploy）
7. 点击 **Apply** / **Create**，等待 3–5 分钟

### 方式 B：手动创建 Web Service

| 项 | 值 |
|----|-----|
| Environment | Node |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Node Version | 20 |

同样添加环境变量 `NEXT_PUBLIC_SITE_URL`。

---

## 第三步：验证

部署成功后访问 Render 给的 URL，检查：

- 首页、产品、案例、联系页
- 图片是否正常
- 电话 / WhatsApp / Email 链接

---

## 绑定域名 rubberlining.cn（可选）

1. Render → 你的服务 → **Settings** → **Custom Domains**
2. 添加 `rubberlining.cn` / `www.rubberlining.cn`
3. 按 Render 提示在域名 DNS 添加 CNAME
4. 把 `NEXT_PUBLIC_SITE_URL` 改为 `https://rubberlining.cn` 并 **Manual Deploy**

---

## 说明

- **Free 套餐**：15 分钟无访问会休眠，首次打开可能慢 30 秒左右
- **图片与内容** 已包含在仓库的 `public/images/` 和 `content/`，Render 上不需要 `rubberlining_mirror`
- 以后更新：改代码 → `git push` → Render 自动重新部署

---

## 常用命令

```bash
cd /Users/chigga/外贸/rubberlining-web
git add .
git commit -m "描述你的修改"
git push
```
