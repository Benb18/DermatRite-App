# DermaRite Selection Guide - rebuild

Skeleton for rebuilding the DermaRite dressing selection guide as one app for iPhone, Android
and web. It runs, but it holds no clinical content yet: the wizard is empty and the catalogue
shows category names only.

- Project brief and rules: `CLAUDE.md`
- What is still needed from DermaRite: `docs/access-checklist.md`
- Content file: `content/content.json`

```bash
npm install
npm run typecheck
npx expo start
```

Web support is not installed yet. Add it with `npx expo install react-dom react-native-web`,
then run `npx expo start --web`.
