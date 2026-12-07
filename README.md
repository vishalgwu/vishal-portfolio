# Vishal Fulsundar: portfolio as a star chart

A dark, single-accent portfolio laid out like a star atlas. Every project and role is a star, grouped into constellations. Built with Next.js 14 (App Router), Tailwind CSS and Framer Motion.

**Live:** https://vishalgwu.github.io/vishal-portfolio/

## What's inside

- **Star chart:** choose a constellation to zoom in, then a star to open its overview, metrics, engineering decisions, architecture and stack.
- **Key to the stars:** filter by live demo, code, still being built, or employment.
- **List view:** the same content as a plain list, and the default on phones.
- **Keyboard:** `1`-`5` enter a constellation, `l` switches view, `?` shows shortcuts, `Esc` goes back.
- About, experience, selected work, approach, capabilities, contact and a printable `/resume`.

## Featured project: Tento Resident OS

[Live application](https://tento-resident-os.vercel.app/) · [Source code](https://github.com/vishalgwu/tento-agents) · [Engineering showcase](https://tento-resident-os.vercel.app/#engineering)

A deployed GenAI maintenance platform built with Next.js, FastAPI, GPT-4.1-mini, LangGraph, Supabase and Upstash. Four role-based workspaces connect resident reporting to typed agent assessments, tenant-scoped policy retrieval and durable job processing. The project includes 339 passing Python tests, PostgreSQL integration checks and automated web contract checks.

![Tento Resident OS application](public/img/tento-resident-os.png)

## Data

All 36 projects live in [`data/projects.json`](data/projects.json), audited from the public repositories of [@vishalgwu](https://github.com/vishalgwu). Every metric is copied from the project's own README. Figures a README labels as targets or provisional (for example GuardMem's AUROC) are labelled that way here too. To add a project, append an object with the same shape and list the row ids it belongs to in `categories`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to ./out
```

The site is a static export. When served from a sub-path (GitHub Pages), set `NEXT_PUBLIC_BASE_PATH=/vishal-portfolio` before building; the included workflow does this on every push to `main`.

## Layout

```
app/               layout, home page, /resume
components/        Atlas (chart and list), StarPanel, Section, Work, Experience, Nav
data/projects.json audited project dataset
lib/sky.ts         constellations, star positions and label placement
lib/data.ts        profile and project helpers
```
