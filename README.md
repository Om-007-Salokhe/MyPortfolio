# OM SALOKHE — Personal Portfolio

A futuristic, interactive personal portfolio website for **OM SALOKHE** (Final-Year Engineering Student — Data Science at Dr. D. Y. Patil Pratishthan's College of Engineering, Kolhapur).

## Features

- **Interactive Hanging Bulb Theme Switcher** — Pull the braided rope (drag, click, or press Enter/Space) to toggle between **Dark Mode** (`#080A12` obsidian with electric cyan `#35D9FF` & neon violet `#A879FF`) and **Light Mode** (`#F4F7FC` studio ivory) with spring pendulum physics and a radial light wave.
- **Living Neural Constellation Background** — Full-viewport animated canvas with synaptic lines, cursor interaction, scroll-velocity parallax, drifting aurora orbs, and click shockwaves.
- **Element-Aware Click Animations** — Distinct GPU-accelerated bursts for buttons, links, cards, inputs, and open canvas clicks, plus a diagonal navigation warp effect.
- **Cinematic Preloader & Split-Screen Hero** — Features Om Salokhe's real professional portrait, rotating roles, Three.js wave field, magnetic CTAs, and quick contact links.
- **Interactive Skill Doors (5)** — Python Development, Artificial Intelligence, Data Science, Data Analytics, and Automation & Testing with hover expansion and detail modals.
- **My Story & Career Timeline** — Scroll-drawn vertical timeline covering education, internships (Octazen Technology, AICTE TechSaksham, Infosys Springboard, Deloitte Australia), and hackathon recognition.
- **3D Tilt & Flip Ability Card** — Pointer-reactive ID pass showcasing portrait, skills, phone, education, and official links.
- **Selected Projects (5)** — Filterable cards with problem/solution modals for Kisan Nursery Connect, Spam Detection, Flipkart Automation, CivicCare, and AI-Powered Internship Allocation & Recommendation Platform.
- **Technical Skills & CX Analytics Explorer** — Six expertise pillars plus an interactive NPS, CSAT, App Drop-off, and Support Tickets visualization (clearly labeled as illustrative demo data).
- **Certifications, Hackathon & Coding Profiles** — Gen-Next AI Hackathon (4th Rank among selected teams), 5 verified certifications, LinkedIn, LeetCode, and a live GitHub public API repository feed.
- **Multi-Step Contact Form** — Validated 3-step form with honeypot spam protection, optional `VITE_CONTACT_ENDPOINT` integration, and `mailto:` / copy-draft fallback.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- GSAP (`ScrollTrigger`) + Framer Motion + Lenis
- Three.js + Canvas 2D
- Lucide React icons

## Run Locally

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

## Configuration

All personal details, links, projects, skills, and credentials are centralized in `src/data/`:

- `src/data/personal.ts`
- `src/data/socialLinks.ts`
- `src/data/skills.ts`
- `src/data/projects.ts`
- `src/data/experience.ts`
- `src/data/certifications.ts`

Copy `.env.example` to `.env` to configure `VITE_CONTACT_ENDPOINT` or `VITE_GITHUB_USERNAME`.
