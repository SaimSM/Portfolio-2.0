# Personal Portfolio — Next.js + TypeScript + Tailwind + Framer Motion

**Tech stack (strict):**
- Next.js (App Router, latest stable)
- TypeScript (`strict` mode)
- Tailwind CSS
- Framer Motion
- Lucide-react (icons)
- clsx / tailwind-merge (class handling)

This repository contains a production-oriented, accessible, minimalist personal portfolio template.

---

## Quick start (exact commands)

> These commands assume Node.js >= 18 and npm (or pnpm/yarn). I'll use `npm` in examples.

1. **Create Next.js app (App Router, TypeScript):**
```bash
npx create-next-app@latest my-portfolio \
  --app \
  --ts \
  --use-npm \
  --eslint \
  --experimental-app \
  --import-alias="@/*"
cd my-portfolio
