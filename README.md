# Rubberlining Web

Modern Next.js site for **Cangzhou Haohe Pipeline Co., Ltd.**

## Local development

```bash
npm install
npm run migrate   # optional: refresh from ../rubberlining_mirror
npm run dev       # http://localhost:3000
npm run build
npm run start
```

## Deploy to GitHub

```bash
git add .
git commit -m "Initial rubberlining Next.js site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rubberlining-web.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub account.

## Deploy to Render

1. Push this repo to GitHub (see above).
2. Open [Render Dashboard](https://dashboard.render.com/) → **New** → **Blueprint**.
3. Connect the GitHub repo — Render reads [`render.yaml`](render.yaml) automatically.
4. Set environment variable:
   - `NEXT_PUBLIC_SITE_URL` = your Render URL, e.g. `https://rubberlining-web.onrender.com`
5. Click **Apply** and wait for the first deploy (~3–5 min).

Or manually: **New Web Service** → connect repo →

| Setting | Value |
|---------|--------|
| Runtime | Node |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Node version | 20 |

Free tier note: the service sleeps after inactivity; first visit may take ~30s to wake.

## Custom domain (optional)

In Render → your service → **Settings** → **Custom Domains** → add `rubberlining.cn`, then update DNS at your registrar. Set `NEXT_PUBLIC_SITE_URL=https://rubberlining.cn` and redeploy.
