# The Observer Pattern in Angular 21: Where RxJS Ends and Signals Begin

[![Angular](https://img.shields.io/badge/Angular-21-red?logo=angular)](https://angular.dev)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-purple?logo=reactivex)](https://rxjs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A production-quality Angular 21 demo accompanying the Medium article [**"The Observer Pattern in Angular 21: Where RxJS Ends and Signals Begin"**](https://medium.com/@kurbanansari) by [Kurban Ansari](https://github.com/kurbanansari).

Clone it, run it, break it, learn from it. No backend required — everything is simulated.

![Dashboard Screenshot](./docs/screenshots/dashboard.png)


## What This Project Teaches

| Concept | Where to look |
|---------|---------------|
| Observer Pattern | `NotificationFeedService` → `NotificationStore` → Components |
| Angular Signals | `notification-store.service.ts` |
| RxJS streams | `fake-websocket.service.ts`, `fake-polling.service.ts` |
| Clean Architecture | `/good-example` vs `/bad-example` |
| Single Source of Truth | `NotificationStore` (Signals only, no RxJS) |

## Quick Start

```bash
git clone https://github.com/kurbanansari/angular-observer-pattern-demo.git
cd angular-observer-pattern-demo
npm install
ng serve
```

Open [http://localhost:4200](http://localhost:4200) — you'll land on the dashboard with live simulated notifications.

### Commands

```bash
ng serve          # Dev server
ng build          # Production build
ng test           # Unit tests (32 tests, Vitest)
ng lint           # ESLint
```

## Architecture

```
Fake WebSocket (RxJS)  ──┐
                         ├── NotificationFeedService  ← merge, catchError, takeUntilDestroyed
Fake Polling (RxJS)    ──┘           ↓
                          NotificationStore  ← Signals only (single source of truth)
                                     ↓
                          computed() signals  ← unreadCount, statistics, recentNotifications
                                     ↓
                          Standalone Components  ← OnPush, zero subscriptions
                                     ↓
                                    DOM
```

### Signals vs RxJS

| Concern | Technology | Why |
|---------|-----------|-----|
| Application state | **Signals** | Synchronous, predictable, easy to debug |
| Derived state | **`computed()`** | Automatic dependency tracking |
| WebSocket streams | **RxJS** | Push-based async events over time |
| HTTP polling | **RxJS** | Retry, delay, error recovery operators |
| Component templates | **Signals** | Direct reads, no async pipe needed |
| Service lifecycle | **`takeUntilDestroyed()`** | Automatic subscription cleanup |

**Rule of thumb:** RxJS handles *events over time*. Signals handle *state right now*.

## Routes

| Path | Description |
|------|-------------|
| `/dashboard` | Main notification dashboard with debug panel and live streams |
| `/good-example` | Clean architecture — store + signals, zero subscriptions |
| `/bad-example` | Intentional anti-patterns for side-by-side comparison |

## Project Structure

```
src/app/
├── core/
│   ├── layout/top-nav/           # Navigation + dark mode toggle
│   └── services/theme.service.ts
├── shared/
│   ├── animations/               # Bell shake, badge pulse, card slide
│   ├── directives/               # Click outside
│   └── pipes/                    # Time ago
└── features/notification/
    ├── components/
    │   ├── notification-bell/    # Animated bell + unread badge
    │   ├── notification-dropdown/
    │   ├── notification-card/
    │   ├── statistics-card/
    │   └── debug-panel/          # Live signal & RxJS debug view
    ├── pages/
    │   ├── dashboard/
    │   ├── good-example/
    │   └── bad-example/
    ├── services/
    │   ├── notification-store.service.ts    # Signals only
    │   ├── notification-feed.service.ts     # RxJS → Store bridge
    │   ├── fake-websocket.service.ts
    │   └── fake-polling.service.ts
    └── models/notification.model.ts
```

## Key Services

### `NotificationStore` — Signals only

Single source of truth. No RxJS.

```typescript
readonly notifications   // readonly signal
readonly unreadCount     // computed
readonly statistics      // computed
addOne(), replaceAll(), markRead(), markAllRead(), remove(), clear()
```

### `NotificationFeedService` — RxJS bridge

Merges WebSocket and polling streams, writes to the store. Components never touch RxJS.

### `FakeWebSocketService`

Emits random notifications every 3–7 seconds. `connect()`, `disconnect()`, `reconnect()`, `pause()`, `resume()`.

### `FakePollingService`

Polls every 30 seconds with simulated latency, failures (25%), and automatic retries.

## Angular 21 Features

- Standalone components (no NgModules)
- Signals, `computed()`, `effect()`
- `inject()` over constructor injection
- `takeUntilDestroyed()` with `DestroyRef`
- Lazy-loaded routes with `loadComponent`
- View transitions
- Strict TypeScript
- Vitest unit testing
- ESLint + Prettier
- Custom UI — no Material, Bootstrap, or Tailwind

## Testing

```bash
ng test
```

32 tests covering:

- `NotificationStore` — state mutations and computed values
- `NotificationFeedService` — feed lifecycle and manual generation
- `FakeWebSocketService` — connection states and event emission
- `FakePollingService` — polling, pause/resume, event logging
- `DashboardComponent` — integration with store
- `NotificationBellComponent` — badge and dropdown behavior

## Author

**Kurban Ansari** — [GitHub](https://github.com/kurbanansari) · [Medium](https://medium.com/@kurbanansari)

## License

[MIT](LICENSE)
