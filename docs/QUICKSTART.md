# Quick Start — Demand First Guide

Get the app running in under a minute.

---

## Prerequisites

- **Node.js** 18+ and **npm** (or yarn/pnpm)

Check:

```bash
node -v   # expect v18+
npm -v
```

---

## 1. Install and run

```bash
cd demand-first-guide
npm install
npm run dev
```

---

## 2. Open in browser

Go to: **http://localhost:3000**

You should see the Home page and the navigation bar (Home, Reel Summary, Demand Validation, Lean Startup, Bible App MVP, Top 10 Validation Ideas).

---

## 3. Navigate

- Click **Reel Summary** for the Instagram reel in table form.
- Click **Demand Validation** for techniques and a quick framework.
- Click **Lean Startup** for principles and Build–Measure–Learn.
- Click **Bible App MVP** for MVP ideas and a 4–8 week path.
- Click **Top 10 Validation Ideas** for ranked tactics and benchmarks.

---

## 4. Production build (optional)

```bash
npm run build
npm start
```

Then open **http://localhost:3000** (or the port shown). Use this for production or staging.

---

## Troubleshooting

| Issue | What to do |
|-------|------------|
| Port 3000 in use | Run `npm run dev -- -p 3001` and open http://localhost:3001 |
| `npm install` fails | Use Node 18+, delete `node_modules` and `package-lock.json`, run `npm install` again |
| Blank or broken layout | Hard refresh (Ctrl+Shift+R / Cmd+Shift+R) or try another browser |

---

## Next

- **Full manual:** [docs/MANUAL.md](./MANUAL.md)
- **Step-by-step tutorial:** [docs/TUTORIAL.md](./TUTORIAL.md)
- **Project README:** [README.md](../README.md)
