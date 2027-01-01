# Natnael Tewodros — Portfolio

> *Ethiopian Roots. Global Engineering.*

Personal portfolio website for **Natnael Tewodros**, a Full Stack Developer based in Addis Ababa, Ethiopia. Built with a Modern Ethiopian Minimalist aesthetic — warm cream backgrounds, forest green, muted gold accents, subtle Tibeb geometric motifs, Amharic typography (`Noto Sans Ethiopic`), and crisp technical mono labels.

## Highlights

- **Ethiopian Coffee Ceremony Intro (`LoadingScreen`)** — A 4-stage animated loading sequence pairing each traditional step with software engineering:
  1. **01 Roast / Compile** (`መቁላት`) — green beans roasting in a *menkeshkesh* pan with rising code glyphs
  2. **02 Incense / Debug** (`ዕጣን`) — frankincense smoke clearing stubborn bugs (`// fixed`)
  3. **03 Brew / Build** (`ማፍላት`) — simmering clay *jebena* steaming `API()`
  4. **04 Pour / Deploy** (`መቅዳት`) — high ceremonial pour filling the *cini* cup (`200 OK`)
  - Ends with a warm animated **ሰላም · Welcome** finale, plus a **Skip intro →** button and full `prefers-reduced-motion` support.
- **Kinetic Hero & Illustrated Portrait** — Bilingual **ሰላም / Hello** greeting paired with a stylized illustrated portrait and scroll progress bar.
- **Featured Projects with Animated Full-Platform Previews** — Filterable showcase and interactive modal featuring real full-page captures of:
  - **Midako** — Telegram-based e-commerce platform (`dealer.midako.et`)
  - **Debal** — Roommate-matching platform
  - **Temari** — Digital learning & assessment platform (`debter.app`)
- **Experience & Education** — Timeline covering Muya Technologies, independent freelance work, and ALX Africa Software Engineering graduation.
- **Reliable CV Download** — Serves `/Natnael_Tewodros_CV.pdf` with `%PDF-` header verification and an embedded fallback copy so downloads stay valid across hosting proxies.
- **SEO & Accessibility** — OpenGraph/Twitter metadata, `NT.` favicon, semantic headings, keyboard-friendly navigation, and reduced-motion support.

## Tech Stack

- **Framework:** React 19 + Vite 8 + TypeScript
- **Styling:** Tailwind CSS v4
- **Motion & Icons:** Framer Motion, Lucide React
- **Fonts:** Plus Jakarta Sans, Noto Sans Ethiopic, IBM Plex Mono

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server (port 3000)
npm run dev

# Type-check
npm run lint

# Run unit tests
npx tsx --test src/utils/portfolio.test.ts

# Build for production
npm run build

# Preview the production build
npm run preview
```

Append `?autostart=1` to the URL during development if you want to skip the intro animation immediately.

## Deployment

This project builds to a static `dist/` folder via `npm run build` and deploys cleanly to:

- **Vercel** / **Netlify** / **Cloudflare Pages** (connect the GitHub repo, build command `npm run build`, output directory `dist`)
- **GitHub Pages**

## Contact

- **Email:** [tewodrosnatnael9@gmail.com](mailto:tewodrosnatnael9@gmail.com)
- **GitHub:** [github.com/Natnael12119](https://github.com/Natnael12119)
- **LinkedIn:** [linkedin.com/in/natnael-tewodros-8a25081b9](https://www.linkedin.com/in/natnael-tewodros-8a25081b9)
