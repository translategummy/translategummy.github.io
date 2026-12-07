# TranslateGummy Web

Static website for **TranslateGummy** (iOS), hosting the landing page, Privacy Policy, and End User License Agreement (EULA) with multilingual support.

## Site Structure & Routes

| Page | English (`en`) | Traditional Chinese (`zh-Hant`) |
| :--- | :--- | :--- |
| Landing Page | `/` | `/zh-hant/` |
| Privacy Policy | `/privacy/` | `/zh-hant/privacy/` |
| EULA | Apple Standard EULA (`/eula/` redirects) | Apple Standard EULA (`/zh-hant/eula/` redirects) |

Shared assets live in `/assets/` (`styles.css` and `site.js`). No build step or external dependencies are required.

## Contact & Publisher

- **Developer:** 4MAudio
- **Support Email:** `4maudio.developer@gmail.com`

## Deployment (GitHub Pages / Static Hosting)

All internal links use relative paths, so this site works seamlessly both on:
- **GitHub Organization Pages** (`https://translategummy.github.io/` or `https://translategummy.github.io/<repo>/`)
- **Static Hosts** (Cloudflare Pages, Vercel, Netlify, or custom domain — publish directory: `.` / root, no build step required)

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.