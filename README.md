# Zephyr Studio

Next.js + React + Framer Motion website for social media management and short-form vertical video production.

## Local development

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000`.

## Production build

```bash
npm run build
npm run start
```

## Deploy to GitHub & Vercel

1. Push this directory to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial Zephyr Studio Next.js site"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new) — Next.js is detected automatically with zero extra configuration.
