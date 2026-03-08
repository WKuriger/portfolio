# 🚀 My Portfolio Website

A clean, modern personal portfolio built with **Next.js**, **Tailwind CSS**, and **TypeScript**.
Dark mode by default, fully responsive, with smooth animations.

---

## ✏️ How to Update Your Content

**You only ever need to edit one file:** `portfolio.config.ts`

Open it in any text editor (even Notepad on Windows or TextEdit on Mac). Every section has comments that explain exactly what to change. Save the file — your changes go live automatically when you redeploy.

---

## 🌐 Getting This Live on the Internet (Step-by-Step)

> **You'll need:** A free GitHub account and a free Vercel account. No terminal required.

---

### Step 1 — Create a GitHub Account (skip if you have one)

1. Go to **[github.com](https://github.com)** and click **Sign up**
2. Enter your email, choose a username and password
3. Verify your email address

---

### Step 2 — Create a New Repository on GitHub

A "repository" (repo) is just a folder on GitHub that stores your website files.

1. Log in to GitHub
2. Click the **+** button in the top-right corner → **New repository**
3. Name it `portfolio` (or anything you like)
4. Make sure it's set to **Public**
5. **Do NOT** check "Add a README file"
6. Click **Create repository**
7. GitHub will show you an empty repo page — **leave this tab open**

---

### Step 3 — Upload Your Files to GitHub

1. On the empty repo page, click **uploading an existing file** (it's a link in the middle of the page)
2. Drag and drop **all the files and folders** from this portfolio folder into the upload area
   *(You can select all with `Cmd+A` on Mac or `Ctrl+A` on Windows, then drag)*
3. Scroll down, leave the commit message as is, and click **Commit changes**
4. Wait a few seconds — your files will appear in the repo ✅

> **Important:** Make sure the folder structure is preserved.
> The `src/` folder, `portfolio.config.ts`, `package.json`, etc. should be at the **top level** of the repo — not inside a subfolder.

---

### Step 4 — Create a Vercel Account and Deploy

Vercel is a free hosting service that detects Next.js automatically.

1. Go to **[vercel.com](https://vercel.com)** and click **Sign Up**
2. Choose **Continue with GitHub** — this links your accounts (recommended)
3. Once logged in, click **Add New…** → **Project**
4. You'll see a list of your GitHub repos — find `portfolio` and click **Import**
5. Vercel auto-detects that it's a Next.js project. **Don't change any settings.**
6. Click **Deploy** 🚀
7. Wait ~60 seconds while Vercel builds your site
8. You'll see a confetti animation and a link like `portfolio-yourname.vercel.app`

**That's it — your site is live! 🎉**

Click the link Vercel gives you to open your portfolio in a browser and share it with anyone.

---

### Step 5 — Get a Custom Domain (Optional, free on Vercel)

Vercel gives you a free `*.vercel.app` domain automatically.
If you want something like `alexjohnson.dev`, you can buy a domain from [Namecheap](https://namecheap.com) or [Google Domains](https://domains.google) (around $10–15/year) and connect it to Vercel in their dashboard under **Settings → Domains**.

---

## 🔄 How to Update Your Portfolio After It's Live

Every time you want to change your content:

1. Edit `portfolio.config.ts` on your computer (or directly on GitHub.com)
2. If editing locally, re-upload the changed file to GitHub (drag-drop like in Step 3)
3. If editing on GitHub: open the file → click the ✏️ pencil icon → edit → click **Commit changes**
4. Vercel automatically detects the change and redeploys in ~30 seconds

---

## 📸 Adding Your Photo

1. Get a photo of yourself (JPG or PNG format)
2. Rename it to `photo.jpg`
3. Upload it to the `public/` folder in your GitHub repo
   *(navigate into the `public` folder, then click "Add file" → "Upload files")*
4. Open `portfolio.config.ts` and change:
   ```
   photo: null,
   ```
   to:
   ```
   photo: '/photo.jpg',
   ```
5. Commit the change — Vercel will redeploy automatically

---

## 🗂️ File Structure

```
portfolio/
├── portfolio.config.ts    ← ✅ Edit this to update ALL your content
├── src/
│   ├── app/
│   │   ├── layout.tsx     ← Site-wide layout (don't need to touch)
│   │   ├── page.tsx       ← Main page (don't need to touch)
│   │   └── globals.css    ← Global styles
│   └── components/        ← All visual sections (don't need to touch)
│       ├── Header.tsx
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Skills.tsx
│       ├── Accomplishments.tsx
│       ├── WorkingOn.tsx
│       ├── Contact.tsx
│       └── Footer.tsx
├── public/                ← Put your photo here
└── package.json
```

---

## 🛠️ Running Locally (Optional — Developers Only)

If you want to preview changes on your own computer before publishing:

1. Install [Node.js](https://nodejs.org) (choose the "LTS" version)
2. Open Terminal (Mac: search "Terminal" in Spotlight; Windows: search "cmd")
3. Navigate to your portfolio folder:
   ```bash
   cd path/to/portfolio
   ```
4. Install dependencies (only once):
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 🤝 Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js 14](https://nextjs.org) | React framework with server rendering |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS styling |
| [TypeScript](https://typescriptlang.org) | Type-safe JavaScript |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark/light mode toggle |
| [Vercel](https://vercel.com) | Free hosting with GitHub integration |

---

*Built with ❤️ — edit `portfolio.config.ts` and make it yours!*
