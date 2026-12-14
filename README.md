# Ahmed Mohamed — Bilingual Portfolio

Built with **Astro 5**, **React 19**, **Motion (`motion/react`)**, and **Tailwind CSS v4** (Oxide Rust engine) using a shadcn-compatible `src/components/ui/` architecture (`elias-author-hero.tsx` & WebGL `edge-blur-marquee-hero.tsx`) for instant static performance, kinetic editorial interaction, full English/Arabic (`LTR`/`RTL`) support, Light/Dark themes, and zero-cost deployment on **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Build and preview production output:

```bash
npm run build
npm run preview
```

## Quick Configuration (`src/config/site.ts`)

1. **GitHub Profile**: Set `links.github` to your GitHub URL (e.g., `'https://github.com/your-username'`).
2. **Pageclip Contact Form (GitHub Student Pack)**:
   - Activate Pageclip via your GitHub Student Developer Pack.
   - Create a site and copy your **Site API Key**.
   - Paste it into `pageclipApiKey` inside `src/config/site.ts`.
   - Until a key is added, the form automatically falls back to a pre-filled `mailto:` email handoff.
3. **Events WebGL Marquee Photos (`public/images/events/`)**:
   - The 3-row interactive WebGL `EdgeBlurMarqueeHero` in `#events` loads local same-origin 4:3 images `event-01.webp` through `event-12.webp` (zero CORS failures).
   - Replace any file in `public/images/events/` with your own 4:3 event photography to update the live WebGL tunnel automatically.

## Deploying to GitHub Pages ($0)

1. Create a GitHub repository named `<your-username>.github.io` (for root URL) or any repo name like `portfolio`.
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) automatically detects custom domains, `<username>.github.io`, or subpath repositories.

## Connecting Your Free Student Pack Custom Domain

1. Claim your free `.dev` (Name.com), `.me` (Namecheap), or `.tech` domain from GitHub Student Developer Pack.
2. Add your domain to a new file `public/CNAME` (one line, e.g., `ahmedmohamed.dev`).
3. Point your DNS records to GitHub Pages (`A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus `CNAME` for `www` → `<username>.github.io`).
4. Enable **Enforce HTTPS** in GitHub Settings → Pages.
