# Habit Garden

A gamified habit tracking and productivity platform built with **React**, **JavaScript**, **Vite**, and **standard CSS**.

## Project Structure

```text
habit-garden/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/              # Static images, logos, and SVG illustrations
│   ├── components/          # Reusable UI and layout components
│   │   ├── common/          # Badge, Button, Card
│   │   ├── layout/          # Navbar, Footer, PageContainer
│   │   └── index.js         # Barrel exports
│   ├── constants/           # Shared configuration (e.g., navigation items)
│   ├── pages/               # Top-level page views (HomePage, PlaceholderPage)
│   ├── styles/              # Design tokens (variables.css) and base styles (global.css)
│   ├── App.jsx              # Root application shell
│   └── main.jsx             # React entry point
├── index.html
└── package.json
```

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` — Start the local Vite development server
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint checks

## Expanding the Project

This starter foundation is structured so upcoming modules can be added cleanly:

- **Authentication**: Add an `src/context/AuthContext.jsx` provider and `src/services/authService.js`, then wire them into the Account page and Navbar.
- **Database Integration**: Add `src/services/habitService.js` (e.g., REST API, Supabase, or Firebase) without changing UI components.
- **Analytics**: Add chart/summary views inside `src/pages/` and reusable metric cards inside `src/components/`.
- **Gamification**: Add garden state, plant growth assets in `src/assets/`, and reward logic in `src/hooks/` or `src/utils/`.
