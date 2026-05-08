# MomGlow Kitchen 🍃

**Your fridge is already your best skincare routine. You just didn't know it.**

Built for the **Nori Mother's Day AI Challenge 2026** — powered by Perfect Corp YouCam API.

## The Idea

Moms make 80% of household food decisions. They buy the blueberries, pack them in lunchboxes, and eat the bruised ones at the bottom. They cook salmon for the family and forget to eat it themselves.

MomGlow Kitchen scans your kitchen, scores every food for your skin, and uses Perfect Corp's Skin Simulation API to show you your actual face after consistently eating those foods. No new products. No new budget.

## Features

- **Kitchen Scanner** — Photo of your fridge/pantry → AI detects foods → skin nutrition score per item
- **Skin Simulation** — Upload selfie → see your face after 4 weeks of eating your kitchen foods (Perfect Corp API)
- **Skin Analysis HD** — 12 concerns scored with overlay masks + food fix recommendations
- **Skin-Smart Meal Planner** — Kid-friendly recipes with high mom skin scores
- **Progress Tracker** — Weekly skin score chart, per-concern improvement over time
- **Cinematic Onboarding** — 3-step flow with animated food scan demo

## Perfect Corp APIs Used

| API | Endpoint | Use |
|---|---|---|
| Skin Simulation | `POST /s2s/v2.0/task/skin-simulation` | Show face after eating kitchen foods |
| Skin Analysis HD | `POST /s2s/v2.1/task/skin-analysis` | 12 concerns + overlay masks |
| Makeup VTO | `POST /s2s/v2.0/task/makeup-vto` | Quick look while food works long-term |

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS + CSS custom properties
- Perfect Corp YouCam API

## Run

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/onboarding` | 3-step cinematic onboarding |
| `/kitchen` | Kitchen scanner + skin simulation |
| `/skin` | AI skin analysis |
| `/meals` | Skin-smart meal planner |
| `/dashboard` | Dashboard with progress tracker |
