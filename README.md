# MumMum Help

A pregnancy companion that keeps a mother, her family and her doctor on one record. Built by Team Power Rangers toward UN Sustainable Development Goal 3.1: fewer mothers dying in pregnancy and childbirth.

This repository holds our Round 1 submission: a static, clickable frontend mockup. Every screen runs in the browser on sample data. It has no backend, no database, no AI code and no sign in.

<p align="center">
  <img src="public/screens/mother-home.png" alt="Mother app, home screen" width="150">
  &nbsp;
  <img src="public/screens/family-home.png" alt="Family app, home screen" width="150">
  &nbsp;
  <img src="public/screens/doctor-today.png" alt="Doctor dashboard, Today page" width="460">
</p>

## What is in the mockup

| Part | Path | What it shows |
| --- | --- | --- |
| Landing page | `/` | The idea, the three portals and a link into every screen |
| Mother app | `/mother` | Her week, kick counter, water and medicine, health log, antenatal visits, reports, birth plan, Mothers' circle, assistant and SOS |
| Family app | `/family` | Her day as it happens, notes and reminders, chat, where she is, the shared birth plan and SOS alerts |
| Doctor dashboard | `/doctor` | Who needs attention first, each mother's daily record, messages, prescriptions, alerts and an emergency map |

The three portals share one demo state in the browser. A kick counted in the mother app shows up in the family app and on the doctor dashboard, and pressing SOS in the mother app raises the alert in the other two.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3100.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3100 |
| `npm run build` | Static export into `out/` |
| `npm run preview` | Serves `out/` on port 3100, after a build |

Two things need an internet connection: the fonts, which are downloaded when the dev server starts or the project is built, and the map screens, which load OpenStreetMap tiles.

To see the emergency flow straight away, add `?demo=sos` to any app URL, for example `/doctor/map/?demo=sos`. Add `?demo=fresh` to put the demo back to its starting state.

## What is real and what is sample

- Every person, reading, date and message is sample data in `src/lib/data.ts`.
- The demo state is kept in the browser's `localStorage` by `src/lib/store.ts`. Nothing is sent to a server.
- The assistant screen answers from a fixed script. No AI model is called.
- Reading a prescription is a simple text rule, not AI.
- PustiKotha and MayerBank appear only as "Coming soon" cards on the landing page.
- The interface is in English. The Bangla option in settings is a switch with no translation behind it yet.

## Built with

Next.js 16 (App Router, static export), React 19, TypeScript, plain CSS with design tokens, lucide-react icons and Leaflet maps.

## Project layout

```
src/
  app/           one page per screen: landing, mother, family, doctor
  components/    phone frame, doctor shell, charts, maps, shared pieces
  lib/           sample data and the shared demo state
  styles/        design tokens and the stylesheets
public/screens/  product pictures shown on the landing page
scripts/         a small step run after the build, for static hosting
```

## Licence

MIT. See [LICENSE](LICENSE).
