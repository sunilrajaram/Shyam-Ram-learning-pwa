# Twin Learning PWA

A React + Vite Progressive Web App for 6-year-old twins focused on English reading, writing and maths.

## Features

- 30-day learning plan
- Separate profiles for Sai Shyam and Sai Ram
- TV Mode for large-screen learning
- Reading cards with speech synthesis
- Writing/copying practice
- Maths quiz with points
- Twin challenge mode
- Parent dashboard
- Local progress saving using localStorage
- Offline-capable service worker
- Installable PWA manifest

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown by Vite, normally:

```text
http://localhost:5173
```

## Open on TV in the same Wi-Fi

Run:

```bash
npm run dev
```

Vite will show a Network URL like:

```text
http://192.168.x.x:5173
```

Open that URL in the Hisense TV browser.

## Production build

```bash
npm run build
npm run preview
```

## Deploy for TV use

Recommended: deploy the project to Netlify, Vercel or GitHub Pages and open the web URL on the TV browser.

## Windows quick start

Double-click:

```text
run-dev.bat
```