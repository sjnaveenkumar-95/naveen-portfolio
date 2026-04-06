# Naveen Portfolio Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a tested React portfolio site for `www.sjnaveenkumar.in` from the selected Google Drive resume source and produce a deployable static build.

**Architecture:** A Vite React TypeScript single-page app with static typed resume data, focused UI components, and one global visual system in CSS. The app should emphasize editorial presentation, strong hierarchy, and responsive sections instead of generic resume templating.

**Tech Stack:** React, TypeScript, Vite, Vitest, Testing Library, CSS

---

## Chunk 1: Source Freeze And Tooling

### Task 1: Freeze the resume source and bootstrap tooling

**Files:**
- Modify: `tmp/resume-latest.txt`
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `index.html`
- Create: `eslint.config.js`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `src/vite-env.d.ts`
- Create: `src/data/resume.ts`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Reconfirm and freeze the Drive export**

Verify that `tmp/resume-latest.txt` matches the selected Drive document `NaveenKumar - Resume - Latest`. Refresh the export only if the source has changed.

- [ ] **Step 2: Add tooling and install dependencies**

Create the Vite React TypeScript baseline, add Vitest and Testing Library support, and install dependencies so tests can run.

- [ ] **Step 3: Run the empty test command to verify tooling boots**

Run: `npm test -- --run`
Expected: PASS with no tests found, or fail only because no test files exist yet.

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "chore: scaffold portfolio app"
```

## Chunk 2: Core Portfolio Content

### Task 2: Implement the first passing content structure

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Modify: `src/data/resume.ts`
- Create: `src/components/section.tsx`
- Modify: `src/components/section.tsx`
- Create: `src/App.test.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the next failing test**

Extend `src/App.test.tsx` to assert the page has:
- a hero heading
- a snapshot band
- an about section
- an experience section
- a skills/expertise section
- a selected wins section
- a writing/publications section
- a contact section with clickable email/linkedin targets
- the text `Altimetrik (client: Samsung)`
- the text `10 Years`
- the text `Trimble Transportation`
- the text `sjnaveenkumar@gmail.com`

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the generated app does not render the required portfolio content.

- [ ] **Step 3: Implement the minimal passing UI**

Build the hero, snapshot, about, experience, expertise, selected wins, writing, and contact sections from typed resume data with semantic HTML and accessible links.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run`
Expected: PASS for the new structure and existing assertions.

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: add portfolio content structure"
```

## Chunk 3: Visual Identity And Final Verification

### Task 3: Add the visual system and responsive polish

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Modify: `src/components/reveal.tsx`
- Create: `src/components/reveal.tsx`
- Test: `src/App.test.tsx`

- [ ] **Step 1: Write the failing test**

Add assertions for stable CTA labels and section headings that should remain intact after styling refactors.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL on the new labels or CTA expectations.

- [ ] **Step 3: Implement the final visual treatment**

Add the editorial layout, typography, gradients, cards, timeline treatment, and reveal motion while keeping the tested content intact. Preserve responsive behavior on mobile and desktop.

- [ ] **Step 4: Run automated verification**

Run:
- `npm test -- --run`
- `npm run build`

Expected:
- Tests pass
- Production build succeeds

- [ ] **Step 5: Commit**

```bash
git add .
git commit -m "feat: polish naveen portfolio"
```

### Task 4: Final review and source notes

**Files:**
- Create: `README.md`
- Modify: `docs/superpowers/specs/2026-04-05-naveen-portfolio-design.md`

- [ ] **Step 1: Document local usage**

Write a short README with install, dev, test, and build commands.

- [ ] **Step 2: Record source provenance**

Note that the selected resume source came from Google Drive doc `NaveenKumar - Resume - Latest` and that `tmp/resume-latest.txt` is the canonical implementation snapshot.

- [ ] **Step 3: Run final verification**

Run:
- `npm test -- --run`
- `npm run build`

Expected:
- PASS
- Vite output generated under `dist/`

- [ ] **Step 4: Commit**

```bash
git add .
git commit -m "docs: add portfolio usage notes"
```
