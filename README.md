# Angular SSR Application with Tailwind CSS

A production-ready Server-Side Rendered (SSR) Angular application built with modern Angular (Signals, standalone components, hydration with event replay), Express 5 engine, Tailwind CSS, and a collapsible/hideable side navigation layout.

---

## 🚀 Key Features

- **Server-Side Rendering (SSR)**: Powered by `@angular/ssr`, `AngularNodeAppEngine`, and Express 5. Delivers instantaneous initial HTML painting with inlined critical CSS.
- **Client-Side Hydration**: Non-destructive hydration with `withEventReplay()` preserves user clicks during loading.
- **Tailwind CSS**: Full utility styling with responsive breakpoints, modern color palettes, and dark mode support.
- **Collapsible & Hideable Side Navigation**:
  - **Full Hide/Show**: Toggle desktop sidebar visibility completely.
  - **Icon-Rail Collapse**: Condense sidebar into a compact 20-unit icon rail with tooltips to maximize content space.
  - **Mobile Drawer**: Responsive off-canvas slide-out drawer with backdrop blur overlay and auto-close on navigation.
- **Top Navigation Bar**:
  - Global toggle buttons for mobile drawer and desktop sidebar.
  - Brand branding with SSR indicators.
  - Quick search input (`⌘K`).
  - Notification drawer and user profile menu.
- **Main Content Section**:
  - Responsive container that adapts margins and padding to sidebar state changes.
  - Multi-route demonstration:
    - `/` **Dashboard**: SSR render timestamp, hydration proof counter, and metric cards.
    - `/analytics` **Analytics**: Latency benchmarks and performance metrics.
    - `/projects` **Projects**: Filterable project cards with progress meters and tag badges.
    - `/settings` **Settings**: Interactive preferences for sidebar default state and SSR caching.

---

## 🛠️ Project Structure

```text
src/
├── app/
│   ├── components/
│   │   ├── navbar/         # Header navigation bar with toggles & notifications
│   │   └── sidebar/        # Collapsible & hideable side navigation
│   ├── pages/
│   │   ├── dashboard/      # SSR proof of hydration & overview
│   │   ├── analytics/      # Performance metrics & telemetry
│   │   ├── projects/       # Project list & filterable cards
│   │   └── settings/       # Layout & SSR configuration toggles
│   ├── services/
│   │   └── navigation.service.ts # Reactive signal state for sidebar visibility & collapse
│   ├── app.config.ts       # Client hydration & routing providers
│   ├── app.config.server.ts # Server-side providers
│   ├── app.routes.ts       # Application routes
│   ├── app.routes.server.ts # SSR ServerRoute configuration (RenderMode.Server)
│   ├── app.ts              # Root standalone component
│   └── app.html            # Main responsive layout template
├── server.ts               # Express 5 SSR server entry point
└── styles.css              # Tailwind CSS integration
```

---

## 💻 Getting Started

### 1. Set the active workspace
In Antigravity or your editor, open:
```text
C:\Users\danra\.gemini\antigravity\scratch\angular-ssr-tailwind
```

### 2. Development Server (with live reload)
```bash
npm start
```
Runs the development server at `http://localhost:4200`.

### 3. Build the Application
```bash
npm run build
```
Generates the browser client bundle and the Node.js Express server bundle in `dist/angular-ssr-tailwind/`.

### 4. Run the SSR Server (Production Mode)
```bash
npm run serve:ssr:angular-ssr-tailwind
```
Launches the Express server listening on `http://localhost:4000` with true Server-Side Rendering.
