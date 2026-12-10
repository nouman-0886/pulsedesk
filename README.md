# PulseDesk — Customer Support & Operations Platform

PulseDesk is a modern customer support and operations platform designed to help support teams manage customer conversations, organize tickets, track team performance, and monitor business operations from one workspace.

Built with React and TypeScript, PulseDesk focuses on a clean user experience, practical workflows, and a scalable frontend architecture.

## Overview

PulseDesk brings essential customer support operations into a single dashboard. It provides dedicated workspaces for conversations, tickets, customer records, team management, analytics, and billing.

**Project Status:** Frontend MVP. In development.

## Features

### Dashboard
- Support performance overview
- Key operational metrics
- Ticket activity and trend charts
- Team workload overview
- Date-range filtering

### Support Inbox
- Conversation list and search
- Conversation status and priority management
- Agent assignment
- Reply composer
- Resolve and reopen conversations
- Customer information panel

### Ticket Management
- Kanban-style ticket board
- Drag-and-drop ticket management
- Search and priority filtering
- Ticket details panel
- Status, priority, and assignee updates

### Customer Management
- Customer directory
- Search and status filtering
- Customer profile details
- Activity history
- Internal notes

### Team Management
- Team member directory
- Role-based filtering
- Agent workload overview
- Invite team members
- Team member details

### AI Copilot
- Suggested customer replies
- Conversation summaries
- Sentiment analysis
- Copy and regenerate responses

*Note: Copilot currently uses sample keyword-based logic. It is not connected to a real AI model or API.*

### Reports & Analytics
- Ticket volume trends
- Ticket status and priority breakdowns
- Agent performance reports
- Date-range filtering
- CSV export

### Settings
- Workspace preferences
- Profile settings
- Notification preferences
- Light, dark, and system themes

### Billing
- Subscription plan selection
- Monthly and yearly billing options
- Usage overview
- Payment method demo
- Invoice downloads and CSV export

## Design

PulseDesk uses a **dimensional SaaS** visual language: layered depth, soft aurora lighting, glass chrome and tactile 3D surfaces.

- **3D Pulse Globe:** a live particle sphere on the overview that follows the pointer. It's drawn on a 2D canvas (about 2 KB, no WebGL library), pauses when off-screen or when the tab is hidden, and renders one still frame for reduced-motion users.
- **Tilt and spotlight surfaces:** metric cards tilt in 3D, and every card gets a cursor-following glow. One delegated pointer listener drives all of them, and it's off on touch devices.
- **Aurora background:** pure-CSS drifting light, a fine grid and grain, animated with GPU-friendly transforms.
- **Token-based theming:** every colour comes from CSS variables, so Light, Dark and System themes switch instantly with a cross-fade and no flash on load.

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/⌘ + K` or `/` | Open the command palette |
| `G` then `O / I / T / C / M / A / R / S / B` | Jump to Overview, Inbox, Tickets, Customers, Team, Copilot, Reports, Settings, Billing |
| `Esc` | Close dialogs, menus and the mobile sidebar |

## Performance

- **Route-level code splitting:** each page is its own chunk, loaded by React Router's `lazy` routes.
- **Prefetch on intent:** hovering or focusing a sidebar link downloads that page in advance.
- **Deferred charts:** Recharts (the largest dependency) streams in after the dashboard has painted.
- **Long-term caching:** separate `react-vendor`, `charts` and `icons` chunks survive app deploys.
- **Self-hosted variable fonts:** Geist and Geist Mono, latin subset loaded via `unicode-range`.

| | Before | After |
|---|---|---|
| JavaScript on first load (gzip) | 274 KB (one 996 KB file) | ~123 KB |
| Production build | ❌ failing | ✅ passing |
| Lint errors | 7 | 0 |

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Type safety |
| Vite (Rolldown) | Development and build tooling |
| Tailwind CSS v4 | Styling on top of a CSS-variable design system |
| React Router | Routing, lazy routes and error boundaries |
| Recharts | Charts and analytics |
| Lucide React | Icons |
| Geist (Fontsource) | Self-hosted variable typefaces |

## Project Structure

```text
src/
├── app/
│   ├── layout/          # AppLayout, Sidebar, Topbar, CommandPalette, AmbientBackground
│   ├── theme/           # ThemeProvider + useTheme (light / dark / system)
│   ├── navigation.ts    # Single source of truth for nav, titles and shortcuts
│   ├── routes.ts        # Lazy page modules + prefetching
│   ├── router.tsx       # Route tree, error boundary, 404
│   └── providers.tsx
├── components/
│   └── feedback/        # Page skeleton, 404 and error screens
├── hooks/               # useSurfaceEffects, useGlobalShortcuts, useCountUp
├── features/            # One folder per page (dashboard, inbox, tickets…)
├── index.css            # Design tokens, components, animations
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/nouman-0886/pulsedesk
```

Navigate to the project directory:

```bash
cd pulsedesk
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Demo & Data Limitations

PulseDesk is currently a frontend MVP.

- The application uses sample customer, ticket, conversation, and team data.
- Most interactions operate through frontend state.
- Some preferences are stored in browser local storage.
- Most operational changes are not connected to a backend database.
- Billing and payment interactions are demonstrations only.
- AI Copilot functionality is simulated using keyword-based logic.

A production version would require backend services, authentication, database integration, real-time communication, payment processing, and an AI provider integration.

## Project Goals

PulseDesk was developed as a portfolio project to demonstrate practical frontend engineering skills, including:

- Building a multi-page SaaS application
- Designing reusable React components
- Managing application state
- Creating responsive layouts
- Implementing interactive data tables and charts
- Handling forms and user interactions
- Building consistent design systems
- Organizing a scalable frontend project structure

## License

This project is developed for portfolio and educational purposes.