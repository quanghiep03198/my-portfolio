# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Giúp nhà tuyển dụng xem dự án và tải CV của Hiệp.

**Architecture:** Two static routes share one server component. Small client components handle navigation and motion.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind CSS, Motion, Playwright.

**Spec:** docs/superpowers/specs/2026-12-28-portfolio-design.md

## Global Constraints
Use the approved warm white, cobalt and charcoal design. Use only CV facts. No publishing or external services.

## Review Focus
Vietnamese text must fit mobile. Keyboard users can open multiple projects. Language changes retain the section. Reduced motion stops animations. PDF download preserves original bytes.

### Task 1 — Pages and assets
Create package.json, tsconfig.json, postcss.config.mjs, eslint.config.mjs, app/(en)/{layout,page}.tsx, app/vi/{layout,page}.tsx, app/content.ts, app/Portfolio.tsx, public/cv.pdf and tests/site.mjs.
- [x] Write smoke assertions for both routes: assert.equal(await page.locator('html').getAttribute('lang'), lang), assert.equal(await page.locator('details').count(),4), compare PDF bytes.
- [x] Run node tests/site.mjs against localhost before implementation and confirm failure.
- [x] Implement Portfolio({lang}:{lang:'en'|'vi'}) with localized metadata, introduction, native disclosures, experience, skills, education and contact. Copy original PDF.
- [x] Run npm run dev then node tests/site.mjs and verify both pages.

### Task 2 — Responsive design and deployment
Create app/globals.css, app/Navigation.tsx, app/Illustration.tsx, README.md, vercel.json. Update tests/site.mjs and Portfolio.
- [x] Add assertions for 375 and 1440 widths, Enter on two summaries, /vi#work, reduced motion. Run and confirm missing navigation fails.
- [x] Implement Navigation({lang}:{lang:'en'|'vi'}) and Illustration() with warehouse SVG. Style responsive layouts and write Vercel preset and instructions.
- [x] Run npm run lint, npm run build, npm start and node tests/site.mjs. Inspect rendered pages and verify production output. Workspace has no Git repository, so leave files in place.


## Verification record
- Task 1. Initial connection refused before server startup. Both locales and CV bytes passed after implementation.
- Task 2. Missing header assertion failed before design integration. Reviewed 375 and 1440 screenshots. Ruling: retain pnpm-lock.yaml because the local install switched to pnpm 11.4.0. Use pnpm for Vercel and local scripts.
- Independent review. Reproduced mobile focus skipping to CV and education switching to contact. Fixed both. pnpm lint, pnpm build, and pnpm test on development and production passed in Chrome.
