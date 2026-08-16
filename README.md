# MindPlay — Play. Learn. Grow.

A modern interactive educational quiz platform — create quizzes, join games with a PIN, compete in real time and climb the leaderboard.

Built with **React 19 + Vite + Tailwind CSS v4 + Lucide Icons**.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Accounts

The app is registration-gated: until you log in, gameplay pages show a **"You must register"** screen. Register or log in from the navbar (or the gate itself).

- **Register** — name + username + password. A unique profile ID (`MP-XXXXXX`) is generated for you.
- **Log in** — username + password, with a **"Remember my account"** checkbox (stays logged in across restarts when checked).
- **Demo accounts** (pre-seeded, real registered profiles so the leaderboard and friends have people):
  - `demo.alex` / `demo123`
  - `demo.max` / `demo123`
  - `demo.sarah` / `demo123`
  - `demo.daniel` / `demo123`
  - `demo.mia` / `demo123`
  - `demo.leo` / `demo123`

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing — hero, stats, how it works, categories, trending quizzes |
| `/play` | Quiz discovery — search (`?q=`), category filters, sorting, quiz cards |
| `/create-game` | Create a game — pick a topic, toggle **Play with bots**, players count, generate a PIN |
| `/game` | Game room — lobby with PIN, timed questions, hints, results, leaderboard, final screen |
| `/join` | Join a game — 6-digit PIN entry (prefilled from `?pin=`) |
| `/create` | Quiz builder — quiz details + question editor with live preview |
| `/friends` | Add friends by profile ID, accept/decline requests, invite to games |
| `/profile` | Player profile — profile ID, level, XP bar, coins, stats, achievements |
| `/shop` | Spend coins on upgrades (frames, titles, badges, hint packs) |
| `/notifications` | Inbox — friend requests, game invites, system messages |
| `/leaderboard` | Real registered players only, live-updating, online indicators |

## Coins, XP & Daily Rewards

- Start with **200 coins**; earn **+50 per game** (+100 bonus for a win), plus XP.
- **Daily reward** (gift icon in the navbar): claim coins each day, streak grows the amount (50 → 200).
- **Hints** in games cost **50 coins** — removes two wrong answers.
- Shop upgrades are cosmetic and permanent (stored on your account).

## Sounds

Sound effects (clicks, correct/wrong, tick, win, coins) are generated with the Web Audio API — no audio files needed. Toggle with the speaker icon in the navbar (preference is remembered).

## Real-time (demo notes)

- The leaderboard shows **only real registered accounts** from local storage and refreshes every 5s with online indicators. With a backend, this becomes truly global/cross-device.
- Friends, requests and invites are stored per-account, so registering a second account in the same browser lets you test the full friend/invite flow.
- Notifications poll local storage every 5s.

## Structure

```
src/
├── components/
│   ├── auth/       # AuthModal, RequireAuth gate
│   ├── layout/     # Navbar, Footer, Layout
│   └── ui/         # Logo, Button, GlassCard, QuizCard, Confetti, DailyReward...
├── data/           # Quizzes, question bank per category, players, levels, categories
├── lib/            # auth context, storage, coins, sound
└── pages/          # One component per route
```

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run lint     # eslint
npm run preview  # preview production build
node scripts/auth-smoke.mjs  # storage/coins logic smoke test
```
