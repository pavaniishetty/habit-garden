# 🌱 Habit Garden

> A gamified habit tracking and productivity platform built with **React**, **JavaScript**, **Vite**, and **standard CSS**.

Habit Garden is designed to help users build consistent daily routines through a calm, minimal interface styled in **sage green, warm cream, and white**. The project emphasizes clean component architecture, responsive design, accessible UI patterns, and zero unnecessary third-party runtime dependencies.

---

## 📑 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Screenshots](#-screenshots)
- [Technology Stack](#-technology-stack)
- [Project Folder Structure](#-project-folder-structure)
- [Installation and Setup](#-installation-and-setup)
- [How to Run Locally](#-how-to-run-locally)
- [Current Development Status](#-current-development-status)
- [Future Enhancements](#-future-enhancements)
- [Author](#-author)

---

## 🌿 Project Overview

**Habit Garden** is a front-end web application focused on making daily habit tracking intuitive, calm, and structured. Rather than relying on heavy UI frameworks or external state libraries, the application is built on modular React components, custom CSS design tokens, and date-keyed `localStorage` persistence.

The codebase separates **reusable UI primitives**, **domain-specific dashboard components**, **page views**, **constants**, and **utility helpers** so upcoming capabilities—such as user authentication, cloud persistence, analytics, and gamified plant growth—can be integrated cleanly without refactoring existing UI components.

---

## ✨ Key Features

Currently implemented in the application:

- **Create, Edit, and Delete Habits** — Add habits with a required name, category, and optional description through an accessible modal form; edit existing habits or remove them with a confirmation dialog.
- **Daily Habit Completion Tracking** — Mark habits as complete or incomplete for the current day, with completion records stored per local date (`YYYY-MM-DD`).
- **Category-Based Filtering** — Organize and filter habits across five built-in categories: `Health`, `Learning`, `Fitness`, `Productivity`, and `Personal Growth` (plus an `All` view).
- **Daily Progress Calculation** — Automatically computes **Total Habits**, **Completed**, and **Remaining** counts in real time as habits are added, toggled, or deleted.
- **Completion Percentage & Progress Bar** — Dynamically calculates the daily completion percentage and displays it with a smooth, accessible progress bar (`role="progressbar"`) and context-aware motivational messages.
- **Browser `localStorage` Persistence** — Saves both habit definitions and daily completion logs locally in the browser so progress remains intact across page refreshes.
- **Responsive Interface & Accessibility** — Adapts smoothly across desktop, tablet, and mobile screens with a responsive navigation bar/mobile drawer, empty states, status/error feedback banners, keyboard-accessible dialogs (`Escape` to close), and ARIA attributes.

---

## 📸 Screenshots

> _Screenshots will be added here as visual assets are captured from the running application._

| View | Preview |
| :--- | :--- |
| **Home Page** | `<!-- Add screenshot: docs/screenshots/home-page.png -->` _Coming soon_ |
| **My Garden Dashboard** | `<!-- Add screenshot: docs/screenshots/my-garden-dashboard.png -->` _Coming soon_ |
| **Add / Edit Habit Modal** | `<!-- Add screenshot: docs/screenshots/habit-modal.png -->` _Coming soon_ |
| **Mobile Responsive View** | `<!-- Add screenshot: docs/screenshots/mobile-view.png -->` _Coming soon_ |

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Library** | React (`^19.3.1`) & React DOM (`^19.3.1`) | Component-based UI and state management (`useState`, `useEffect`, `useMemo`) |
| **Language** | JavaScript (ES Modules) | Application logic and helper utilities |
| **Build Tool** | Vite (`^8.4.0`) & `@vitejs/plugin-react` | Fast local development server and production bundling |
| **Styling** | Standard CSS & CSS Custom Properties | Modular component/page stylesheets and sage/cream/white design tokens |
| **Storage** | Browser `localStorage` | Client-side persistence for habits and daily completion records |
| **Code Quality** | Oxlint (`^1.94.0`) | Fast linting for React hooks and code quality rules |
| **Version Control** | Git & GitHub | Source control and project hosting |

---

## 📁 Project Folder Structure

```text
habit-garden/
├── public/
│   └── favicon.svg                     # Browser tab icon
├── src/
│   ├── assets/
│   │   ├── garden-hero.svg             # Hero section botanical illustration
│   │   └── sprout-logo.svg             # Brand logo and empty-state emblem
│   ├── components/
│   │   ├── common/                     # Generic reusable UI primitives
│   │   │   ├── Badge.jsx / Badge.css
│   │   │   ├── Button.jsx / Button.css
│   │   │   ├── Card.jsx / Card.css
│   │   │   ├── FeedbackBanner.jsx / FeedbackBanner.css
│   │   │   └── Modal.jsx / Modal.css
│   │   ├── garden/                     # Habit-tracking dashboard components
│   │   │   ├── DeleteConfirmModal.jsx / DeleteConfirmModal.css
│   │   │   ├── EmptyHabitsState.jsx / EmptyHabitsState.css
│   │   │   ├── HabitCard.jsx / HabitCard.css
│   │   │   ├── HabitFormModal.jsx / HabitFormModal.css
│   │   │   ├── ProgressSummary.jsx / ProgressSummary.css
│   │   │   └── WelcomeBanner.jsx / WelcomeBanner.css
│   │   ├── layout/                     # Shared page shell components
│   │   │   ├── Footer.jsx / Footer.css
│   │   │   ├── Navbar.jsx / Navbar.css
│   │   │   └── PageContainer.jsx / PageContainer.css
│   │   └── index.js                    # Component barrel exports
│   ├── constants/
│   │   ├── habits.js                   # Habit categories and localStorage keys
│   │   └── navigation.js               # Top-level navigation items
│   ├── pages/
│   │   ├── HomePage.jsx / HomePage.css
│   │   ├── MyGardenPage.jsx / MyGardenPage.css
│   │   ├── PlaceholderPage.jsx / PlaceholderPage.css
│   │   └── index.js                    # Page barrel exports
│   ├── styles/
│   │   ├── global.css                  # Base reset and app-shell layout
│   │   └── variables.css               # Design tokens (colours, spacing, fonts)
│   ├── utils/
│   │   └── habitHelpers.js             # Date formatting, greetings, and storage helpers
│   ├── App.jsx                         # Root application layout and view switching
│   └── main.jsx                        # React entry point
├── .oxlintrc.json                      # Oxlint configuration
├── index.html                          # HTML entry template
├── package.json                        # Project scripts and dependencies
├── vite.config.js                      # Vite configuration
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)
- **Git**

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/pavaniishetty/habit-garden.git
   ```

2. **Navigate to the project directory**

   ```bash
   cd habit-garden
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

---

## 🚀 How to Run Locally

Use the scripts defined in `package.json`:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production build locally for previewing |
| `npm run lint` | Runs Oxlint checks across the codebase |

To start developing locally:

```bash
npm run dev
```

Then open the local URL printed in your terminal (typically `http://localhost:5173`).

> **Windows PowerShell note:** If script execution is restricted (`npm.ps1` cannot be loaded), use `npm.cmd run dev`, `npm.cmd run lint`, and `npm.cmd run build`.

---

## 📊 Current Development Status

Habit Garden is being built incrementally in milestones:

| Area | Status | Notes |
| :--- | :--- | :--- |
| **Application Shell & Design System** | ✅ Completed | Responsive navbar, footer, page container, and sage/cream/white CSS tokens |
| **Home Page** | ✅ Completed | Hero introduction and modular platform overview cards |
| **My Garden Habit Dashboard** | ✅ Completed | Habit CRUD, daily check-ins, category filters, progress bar, and `localStorage` persistence |
| **Analytics Page** | 🚧 Placeholder | Currently displays a roadmap placeholder view |
| **Account Page** | 🚧 Placeholder | Currently displays a roadmap placeholder view |

---

## 🔮 Future Enhancements

The following features are planned for upcoming milestones and are **not yet implemented**:

- **Gamified Virtual Garden** — Visual plant growth stages, rewards, and streak-based milestones tied to daily habit check-ins.
- **Progress Analytics** — Historical completion charts, streak summaries, and weekly consistency insights.
- **User Authentication** — Sign-up, sign-in, and personalized account preferences.
- **Cloud Database Integration** — Persistent multi-device syncing via a backend/database service.

---

## 👩‍💻 Author

**Pavani Shetty**

- GitHub: [@pavaniishetty](https://github.com/pavaniishetty)
- Repository: [pavaniishetty/habit-garden](https://github.com/pavaniishetty/habit-garden)
