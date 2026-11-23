# Play Media : A YouTube Clone

Modern YouTube clone built with React 18 and Material UI 5, using the YouTube v3 API from RapidAPI.

## Setup

```bash
npm install --legacy-peer-deps
cp .env.example .env      # then put your own RapidAPI key inside
npm start
```

## Scripts

- `npm start` - dev server
- `npm test` - run tests
- `npm run build` - production build (`build/`)

## Deploy (Firebase Hosting)

```bash
npm run build
firebase deploy
```

> **Security note:** any `REACT_APP_*` variable is bundled into the public JS, so the RapidAPI key is
> visible to anyone using the site. Restrict/rotate the key in RapidAPI, or move the API calls behind
> a small backend (e.g. Firebase Cloud Functions).
