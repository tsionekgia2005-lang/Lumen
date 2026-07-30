# Lumen – Your money, cleared automatically

**Lumen** is a global B2C AI product that finds unused subscriptions, overpriced services and administrative waste — then takes action so you don’t have to.

> Connect once. Lumen continuously finds money leaks and stops them for you.

## Vision

Most people leak money every month through forgotten subscriptions, overpriced services and administrative friction.  
Existing tools mostly *show* the problem. Lumen is built to *solve* it with as much autonomy as possible.

**Goal:** Become the default personal money-clearing agent for millions of people worldwide.

## Core Value

1. Connect email (and later banks where possible)
2. Automatically detect every recurring payment
3. Identify what is actual waste
4. Offer one-click or prepared actions (cancel, negotiate, switch)
5. Show clear monthly savings

The user should feel: “I finally have someone handling the boring money stuff.”

## Pricing (MVP)

| Plan    | Price     | Focus                    |
|---------|-----------|--------------------------|
| Starter | €9/month  | Detection + clear actions |
| Pro     | €19/month | Maximum automation       |

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- next-intl (EN, EL, FR, DE, ES)
- Supabase (Auth + Database)
- Stripe (Subscriptions)
- OpenAI (Intelligent detection & recommendations)

## Project Structure

```
lumen/
├── src/
│   ├── app/[locale]/     # Landing, Auth, Dashboard, Settings
│   ├── components/
│   ├── i18n/
│   ├── lib/
│   └── types/
├── messages/             # Translations
└── README.md
```

## Quick Start

```bash
cd lumen
npm install
cp .env.example .env.local
# Add Supabase + Stripe + OpenAI keys
npm run dev
```

## Principles

- Pure B2C
- Global from day one
- As autonomous as possible
- Clear, measurable value in euros
- Beautiful, trustworthy, minimal interface

---

Built to become the best product in the world at clearing personal money waste.
