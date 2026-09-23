# StockSense AI responsive frontend rebuild

## Goal
Rebuild the frontend as a responsive React trading terminal while preserving every existing FastAPI endpoint, request shape, response shape, and trading behavior. The uploaded screenshot is a layout reference only.

## Product structure
- Create a shared desktop shell with top market bar, collapsible left navigation, center workspace, and right utility rail.
- Create a separate mobile composition with three header rows, drawer navigation, stacked content, and fixed four-item bottom navigation.
- Add dedicated pages for Dashboard, AI Signals, Watchlist, Paper Trading, Journal, Performance, Pass Plans, Alerts & Brokers, Settings, and Profile.
- Keep all navigation real and route-backed; no dead links or placeholder screens.

## Existing backend integration
- Use relative `/api/*` calls only.
- Preserve streaming scan parsing with fallback from `/api/analyze/stream` to `/api/analyze`.
- Preserve live Nifty status, stock search/filtering, stock prices, scan categories, auto-scan, confidence threshold, paper orders, position closing, reset, portfolio refresh, journal summaries/history, Telegram status/test, SaaS plans, and existing Google/session flow.
- Do not modify, copy, migrate, or replace any Python backend code.
- Never synthesize market, signal, portfolio, trade-history, surveillance, broker-connection, or notification data. Show explicit unavailable/empty states when the backend does not expose a requested value.

## Core behavior
- Dashboard: profile greeting, market signal derived from real scan results, Nifty status, scan actions, portfolio metrics, current signals, capital-protection status, and surveillance values available from portfolio positions.
- AI Signals: Nifty, budget, and fast-scalp streaming scans; auto-scan control; confidence threshold; detailed signal and guard views; paper-order actions.
- Watchlist: backend stock universes, search, categories, sector filtering, live detail lookup, and single-stock analysis.
- Paper Trading: backend balance/positions/history, manual and quick orders, close flows, risk/reward preview, trade reason, and reset confirmation.
- Performance and Journal: backend-driven summaries, orders, trade history, signal history, and responsive desktop tables/mobile cards.
- Plans and brokers: render backend-provided plans and partner information; retain existing non-payment selection behavior and label broker referral status honestly.
- Settings: only working preferences—confidence, auto-scan, browser notifications, sound, and paper/live mode safety state.
- Profile and notifications: populate from the existing stored auth response; notification panel records real frontend events such as scan completion, orders, market state changes, and API failures.
- Live mode remains unavailable unless a valid broker connection is exposed by the existing backend; no paper action can place a live order.

## Responsive implementation
- Mobile 320–767: dedicated compact header rows, drawer, one-column cards, touch targets, fixed bottom bar, mobile trade cards, full-width scrollable dialogs.
- Tablet 768–1023: compact rail/header and two-column sections where content permits.
- Laptop 1024–1439: desktop shell with condensed side and right rails.
- Desktop 1440+: full reference-inspired three-column terminal layout.
- Prevent page-level horizontal overflow; constrain charts, grids, dialogs, long labels, and table replacements.

## Technical details
- Add a typed API client and shared domain types matching the current FastAPI responses.
- Add a small client state layer for auth, preferences, notifications, scan state, polling, and safe mutations.
- Use existing accessible dialog, drawer, select, slider, switch, table, and button components.
- Add route-specific metadata to every page.
- Retain semantic design tokens and implement the dark glass trading-terminal system in the global stylesheet.

## Validation
- Verify navigation and dialogs through the running preview.
- Exercise API-backed empty/error states without substituting fake values.
- Test widths 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920 for horizontal overflow.
- Test mobile drawer, bottom navigation, notifications, profile menu, scans, watchlist detail, paper-order dialogs, tables/cards, and settings controls.
- Confirm no Python/backend files are changed.
