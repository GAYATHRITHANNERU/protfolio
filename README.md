# Production-Ready Developer Portfolio Website | Gayathri Thanneeru

A modern, high-performance, dark-themed developer portfolio website engineered with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

![Gayathri Thanneeru Portfolio](https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop)

---

## 🚀 Technical Features & Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router, Server Components, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom glassmorphism utilities & cyber neon color tokens
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for micro-interactions, spring transitions, and floating effects
- **Icons**: [Lucide React](https://lucide.dev/) icons
- **SEO & Metadata**: Complete OpenGraph, Twitter card metadata, and semantic HTML5 hierarchy
- **Responsive Layout**: Designed for seamless viewing on Mobile, Tablet, and Desktop screens
- **Deployment**: Optimized for single-click deployment on [Vercel](https://vercel.com/)

---

## 🛠️ Project Structure

```
protfolio/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind directives, animations & glass styles
│   │   ├── layout.tsx           # SEO metadata, font definitions, dark layout wrapper
│   │   └── page.tsx             # Main page incorporating all sections
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky navigation header with mobile drawer
│   │   ├── HeroSection.tsx      # Headline, status badge, stats counter & CTAs
│   │   ├── AboutSection.tsx     # Bio, IBM Internship spotlight, JNTUK degree & Certifications
│   │   ├── SkillsSection.tsx    # Categorized skill badges (Frontend, ML, Databases, Tools)
│   │   ├── ProjectsSection.tsx  # Filterable project card grid with detail modal
│   │   ├── ContactSection.tsx   # Form with real-time validation & direct social links
│   │   └── Footer.tsx           # Footer with smooth scroll back-to-top button
│   └── data/
│       └── portfolioData.ts     # Centralized resume & site data store
├── tailwind.config.js           # Theme configuration (colors, keyframes, utilities)
├── next.config.js               # Next.js production settings
├── tsconfig.json                # TypeScript strict configuration
└── package.json                 # Dependencies and scripts
```

---

## 💻 Local Development Setup

### Prerequisites

Ensure you have **Node.js 18+** and **npm** installed on your system.

### Steps

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

3. **View in Browser**:
   Open [http://localhost:3000](http://localhost:3000) to view the live portfolio.

---

## 📦 Building for Production

To test the production build locally and ensure zero TypeScript or linting errors:

```bash
npm run build
```

To start the production server locally:
```bash
npm run start
```

---

## 🌐 Deploying to Vercel

1. Push your repository to **GitHub** / **GitLab** / **Bitbucket**.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your `protfolio` repository.
4. Framework Preset will be automatically detected as **Next.js**.
5. Click **"Deploy"**. Vercel will build and host your portfolio with global CDN edge performance!
