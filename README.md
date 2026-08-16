# MindPlay — Play. Learn. Grow.

A modern interactive educational quiz platform — create quizzes, join games with a PIN, compete in real time and climb the leaderboard.

Built with **React 19 + Vite + Tailwind CSS v4 + Lucide Icons**.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing — hero, animated stats, how it works, categories, trending quizzes |
| `/play` | Quiz discovery — search, category filters, sorting, quiz cards |
| `/join` | Join a game — 6-digit PIN entry with animation |
| `/create` | Quiz builder — quiz details + question editor with live preview |
| `/game` | Game room — lobby, timed questions, results, leaderboard, final screen |
| `/profile` | Player profile — level system, XP progress bar, stats, achievements |
| `/leaderboard` | Global rankings — period filters, podium, medals |

## Structure

```
src/
├── components/
│   ├── layout/    # Navbar, Footer, Layout
│   └── ui/        # Logo, Button, GlassCard, QuizCard, Confetti, AnimatedCounter...
├── data/          # Mock quizzes, players, leaderboard, levels, categories
└── pages/         # One component per route
```

## Notes

- All data is mocked in `src/data/` — swap in a real backend (auth, quiz persistence, real-time game rooms) when ready.
- The logo/favicon (`public/favicon.svg`, `src/components/ui/Logo.jsx`) is a generated brand mark following the MindPlay palette. Replace with the official logo assets when available.
- Brand palette lives in `src/index.css` under `@theme` — Dark Navy `#071A3D`, Purple `#8B32FF`, Electric Blue `#168CFF`, Cyan `#16D9FF`, Pink `#FF4F8B`, Green `#16D9A0`, Yellow `#FFB52E`.

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run lint     # eslint
npm run preview  # preview production build
```
