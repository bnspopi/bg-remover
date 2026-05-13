# ClearCut AI — Background Remover

A production-grade AI background removal SaaS built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Powered by the [remove.bg](https://www.remove.bg/) API.

---

## ✨ Features

- **Instant AI Background Removal** — sub-3-second processing via remove.bg
- **Drag & Drop Upload** — drag, drop, or click-to-browse; JPG / PNG / WEBP
- **Before/After Comparison Slider** — interactive split-view of original vs result
- **HD Transparent PNG Download** — full-resolution output
- **Copy to Clipboard** — one-click copy of processed image
- **Secure API Route** — API key never exposed to the browser
- **Glassmorphism UI** — dark premium design with gradient glows
- **Framer Motion Animations** — smooth page transitions and micro-interactions
- **Fully Responsive** — mobile-first design
- **Toast Notifications** — success / error feedback
- **Processing Animation** — animated spinner with progress steps
- **Pricing, FAQ, Features, Footer** sections

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or download the project
cd bg-remover

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Add your remove.bg API key to .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 🔑 Environment Variables

Create a `.env.local` file in the project root:

```env
REMOVEBG_API_KEY=your_removebg_api_key_here
```

> ⚠️ Never expose this key in frontend code. It is only used server-side via `/app/api/remove-background/route.ts`.

---

## 📁 Folder Structure

```
bg-remover/
├── app/
│   ├── api/
│   │   └── remove-background/
│   │       └── route.ts          # Secure API route (calls remove.bg)
│   ├── globals.css               # Global styles, animations, utility classes
│   ├── layout.tsx                # Root layout with fonts, metadata, Toaster
│   └── page.tsx                  # Home page (assembles all sections)
├── components/
│   ├── Navbar.tsx                # Fixed top nav with glassmorphism
│   ├── HeroSection.tsx           # Animated hero with floating blobs
│   ├── UploadWorkspace.tsx       # Upload orchestrator (state machine)
│   ├── UploadZone.tsx            # Drag & drop upload area
│   ├── ProcessingView.tsx        # Animated loading / processing UI
│   ├── ComparisonSlider.tsx      # Interactive before/after slider
│   ├── ResultPanel.tsx           # Download, copy, compare controls
│   ├── FeaturesSection.tsx       # Feature cards grid
│   ├── HowItWorksSection.tsx     # 3-step process visualization
│   ├── PricingSection.tsx        # Pricing tiers (UI only)
│   ├── FAQSection.tsx            # Accordion FAQ
│   └── Footer.tsx                # Site footer
├── hooks/
│   └── useBackgroundRemoval.ts   # Custom hook for upload state & API logic
├── lib/
│   └── utils.ts                  # cn(), formatFileSize(), downloadImage(), etc.
├── types/
│   └── index.ts                  # TypeScript type definitions
├── .env.local                    # 🔒 Environment secrets (gitignored)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🌐 Deployment on Vercel

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Add environment variable: `REMOVEBG_API_KEY = your_key`
5. Click **Deploy**

That's it — Vercel auto-detects Next.js and deploys.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework + API routes |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations & transitions |
| Lucide React | Icon library |
| react-dropzone | File drag & drop |
| axios | HTTP requests |
| react-hot-toast | Toast notifications |
| remove.bg API | AI background removal |

---

## 🔌 API Integration

The frontend **never** calls remove.bg directly. Instead:

1. User uploads image → frontend POSTs to `/api/remove-background`
2. Next.js API route reads `REMOVEBG_API_KEY` (server-side only)
3. Route forwards image to `https://api.remove.bg/v1.0/removebg`
4. Response (PNG blob) is streamed back to the client

---

## 🚧 Future Enhancements

- **Batch processing** — queue multiple images simultaneously
- **AI image enhancement** — upscale and sharpen after removal
- **Custom backgrounds** — replace with solid colors or gradient fills
- **History gallery** — local storage of recent processed images
- **Browser extension** — remove.bg directly from any webpage
- **Webhook support** — async processing with callback URLs

---

## 📄 License

MIT License — free to use for personal and commercial projects.
