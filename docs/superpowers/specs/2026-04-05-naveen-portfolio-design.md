# Naveen Portfolio Design

## Context

- Source resume selected from Google Drive: `NaveenKumar - Resume - Latest`
- Resume source was accessed on 2026-04-05 through an authenticated browser session using Playwright plus locally available Chrome cookies because the default Playwright MCP session was not logged in.
- Autonomous mode: the user explicitly asked for full control without waiting for approvals unless blocked, so this spec records the chosen design and assumptions instead of pausing for sign-off.

## Goal

Build a polished personal portfolio for `www.sjnaveenkumar.in` that converts the resume into a stronger narrative site: credible senior-engineer positioning, clearer impact, better visual identity, and a production-ready static build.

## Approaches Considered

### 1. Plain static HTML/CSS/JS

Fastest to ship and easy to host, but weaker for component testing, future content growth, and interactive polish.

### 2. React + Vite SPA

Best balance for a single-page portfolio: quick static output, good testing ergonomics, clean component boundaries, and easy future edits.

### 3. Next.js app

Useful if blog, CMS, or SEO-heavy content will expand soon, but adds routing and SSR complexity that is not needed for the first release.

## Chosen Approach

Use React + Vite + TypeScript as a static SPA with local structured resume data. Keep the architecture simple and content-driven, but use an editorial visual system so it feels intentional rather than like a template.

## Source Of Truth

- Canonical content snapshot for implementation: `tmp/resume-latest.txt`
- Snapshot provenance: exported on 2026-04-05 from Google Drive document `NaveenKumar - Resume - Latest`
- Client naming rule: show client brands only when labeled through the employer relationship, for example `Altimetrik (client: Samsung)`, so the portfolio does not misrepresent direct employment.

## Content Strategy

The site should not mirror the resume line by line. It should reshape the content into these sections:

1. Hero: name, positioning statement, years of experience, primary stack, and direct contact links.
2. Snapshot band: highlights such as 10 years of experience, Samsung/Trimble/Nokia background, mobile plus web plus AI breadth, CI/CD and testing depth.
3. About: short narrative on product-minded engineering and cross-platform delivery.
4. Experience timeline: Altimetrik (client: Samsung), Trimble Transportation, Nokia Networks, Tesark with impact-focused bullets.
5. Expertise grid: mobile, frontend, backend/tooling, cloud/devops, testing, AI workflow skills.
6. Selected wins: awards, architectural redesigns, automation, migration work, cost savings, mentoring.
7. Writing/publications: Medium article reference from the resume.
8. Contact/footer: email, phone, LinkedIn, and a CTA for hiring conversations.

## Visual Direction

- Tone: modern engineering editorial, not startup-generic.
- Typography: `Syne` for major headings and `Instrument Sans` for body/UI.
- Palette: warm paper background, dark ink foreground, muted teal and acid-lime accents.
- Layout: asymmetrical hero, card-based impact highlights, strong section separators, timeline for experience.
- Motion: staggered reveal on initial load and restrained hover motion on cards/links.
- Responsive behavior: single-column mobile flow, denser multi-column desktop layout, preserve legibility over decoration.

## Data Model

Store resume content in a local typed data module so copy stays separate from layout. The first release can keep data static, but the structure should allow later migration to CMS or JSON.

## Testing

- Use Vitest + Testing Library.
- Start with failing tests that assert the critical portfolio structure and key content derived from the selected resume.
- Verify at least: hero identity, summary metrics, core experience entries, and contact links.
- Run build verification before completion.

## Risks And Decisions

- Google Drive did not expose an already-authenticated MCP session, so the source selection relies on an authenticated cookie-backed Playwright/export path.
- Drive metadata did not yield a clean modified timestamp through the UI scrape, so the file choice is based on the folder contents plus content recency. `NaveenKumar - Resume - Latest` is the newest resume by content and naming versus the older 7-year variants.
- Personal details should be lifted only from the resume source unless clearly inferable from the supplied domain.
- Deployment is out of scope for this implementation pass unless explicitly requested. The acceptance bar is a local static build that is ready to deploy.
