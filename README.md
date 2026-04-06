# Naveen Portfolio

Portfolio site for `www.sjnaveenkumar.in`, built from the Google Drive resume source selected during this session.

## Source

- Canonical implementation snapshot: `tmp/resume-latest.txt`
- Drive document used for the export: `NaveenKumar - Resume - Latest`

## Commands

```bash
npm install
npm run dev
npm test -- --run
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

## Firebase Hosting

```bash
firebase login
npm run build
firebase deploy --only hosting
```

The live Firebase project uses project ID `sjnaveenkumar-portfolio`.

## Notes

- The app is a static Vite + React + TypeScript site.
- Styling lives in `src/styles.css`.
- Resume-driven content is structured in `src/data/resume.ts`.
- Firebase Hosting configuration lives in `firebase.json` and `.firebaserc`.
