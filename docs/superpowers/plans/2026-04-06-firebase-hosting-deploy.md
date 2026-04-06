# Firebase Hosting Deploy Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a new Firebase project named `naveenkumar-portfolio`, configure Hosting for the existing Vite portfolio, and publish a verified live URL.

**Architecture:** Keep the app as a static Vite build and deploy the generated `dist/` directory to Firebase Hosting. Store minimal Firebase configuration in the repo so future rebuilds and redeploys are reproducible without changing the app runtime.

**Tech Stack:** Firebase CLI, Firebase Hosting, Vite, React, TypeScript

---

## Chunk 1: Hosting Configuration

### Task 1: Add repository deployment configuration

**Files:**
- Create: `firebase.json`
- Create: `.firebaserc`
- Modify: `.gitignore`
- Modify: `README.md`

- [ ] **Step 1: Add Firebase Hosting configuration**

Create `firebase.json` that serves the built `dist/` output, ignores deployment-only local files, and rewrites unknown routes to `index.html`.

- [ ] **Step 2: Bind the repository to the target Firebase project**

Create `.firebaserc` with the default project alias set to `naveenkumar-portfolio`.

- [ ] **Step 3: Ignore local Firebase cache output**

Update `.gitignore` to exclude the `.firebase/` directory created by the CLI.

- [ ] **Step 4: Document deploy commands**

Update `README.md` with build and deploy commands for Firebase Hosting.

## Chunk 2: Build, Provision, And Deploy

### Task 2: Publish the live site

**Files:**
- Verify: `dist/`

- [ ] **Step 1: Run automated verification**

Run:
- `npm test -- --run`
- `npm run build`

Expected:
- Tests pass
- Production build succeeds

- [ ] **Step 2: Create the Firebase project**

Run:
- `firebase projects:create naveenkumar-portfolio --display-name "naveenkumar-portfolio"`

Expected:
- Project creation succeeds, or the command confirms the project already exists under the authenticated account.

- [ ] **Step 3: Deploy Hosting**

Run:
- `firebase deploy --only hosting`

Expected:
- Hosting deploy succeeds and returns the live Hosting URL.

- [ ] **Step 4: Verify the live site**

Run an HTTP request against the deployed Hosting URL and confirm it returns a successful response for the portfolio home page.
