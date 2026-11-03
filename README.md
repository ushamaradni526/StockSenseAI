# StockSenseAI

IMPORTANT: I need a FULLY RESPONSIVE StockSense AI frontend, but DO NOT simplify or remove my requested requirements.

The website must be responsive across:

- Mobile

- Tablet

- Laptop

- Desktop

BUT mobile and desktop should have their own proper layouts based on my reference screenshots. Do NOT simply shrink the desktop UI into mobile.

==================================================

1. FIRST INSPECT MY EXISTING PROJECT

==================================================

Before making UI changes:

- Inspect the complete existing frontend.

- Inspect all existing backend APIs and functionality.

- Understand the current StockSense AI trading logic.

- Preserve every existing working feature.

- Do NOT replace working backend functionality with dummy/mock functionality.

- Do NOT delete existing API endpoints.

- Do NOT remove existing trading, journal, watchlist, scan, portfolio, broker, alert, pass-plan or authentication functionality.

Existing backend functionality must continue working.

==================================================

2. RESPONSIVE DESIGN REQUIREMENT

==================================================

Create a responsive production-quality UI.

Breakpoints must properly support:

Mobile:

320px - 767px

Tablet:

768px - 1023px

Laptop:

1024px - 1439px

Desktop:

1440px+

There must be:

- NO horizontal scrolling

- NO overlapping cards

- NO cut-off buttons

- NO broken tables

- NO unreadable text

- Proper spacing at every screen size

- Touch-friendly buttons on mobile

- Responsive charts

- Responsive tables

- Responsive modals

- Responsive navigation

IMPORTANT:

Mobile layout and desktop layout should be intentionally composed differently where necessary.

==================================================

3. MOBILE TOP HEADER — EXACT REQUIREMENT

==================================================

On mobile, top section should be:

ROW 1:

[☰ Hamburger] [StockSense AI logo/name]        [🔔] [Profile]

Hamburger:

- Opens complete navigation drawer.

- Navigation must contain:

Dashboard

AI Signals

Watchlist

Paper Trading

Journal

Performance

Pass Plans

Alerts & Brokers

Settings

Profile

ROW 2 — MARKET INFORMATION:

[Market Open/Closed]

NIFTY 50

₹ price

+/- change

percentage change

This should be a separate clean market information section below the top bar.

ROW 3 — TRADING MODE:

[ Paper Trading ▼ ]

Allow:

- Paper Trading

- Live Trading

Live Trading must require proper broker connection and confirmation.

==================================================

4. MOBILE MAIN DASHBOARD

==================================================

After the market information:

Show:

1. Greeting

Good Evening, {User Name}! 👋

The name must come from the user's profile.

2. AI Market Signal card

Show:

- BUY / SELL / NEUTRAL / AVOID

- Confidence

- Market explanation

- Relevant technical information

3. Scan cards

Two main cards:

[ Scan Nifty 50 ]

[ Budget Stocks ]

Use the existing backend scanning functionality.

Do NOT create fake scan results.

4. Portfolio Overview

Show:

- Total Capital

- Available Balance

- Invested Amount

- Today's P&L

- Overall P&L

- Open Positions

5. Today's AI Signals

Show real signals from backend.

Each signal should support:

- BUY

- SELL

- AVOID

- Entry

- Stop Loss

- Target

- Confidence

- Risk/Reward

- Technical details

- Paper trade action

6. Capital Protection

Show the existing capital protection system.

Include the existing guards such as:

- Sector Trend Guard

- VWAP Alignment Guard

- Nifty Macro Trend Guard

- Daily Loss Circuit Breaker

- Market Hours Guard

- Midday Dead-Zone Guard

- Risk-Reward enforcement

- Historical Event Reaction

- Structural Support/Resistance

- Auto Exit / Trailing Stop / Profit Lock

7. Active Intraday Surveillance

Show:

- Current P&L

- Peak P&L

- Locked Floor

- Trailing Lock Progress

- 5-minute reversal status

- Safe / Warning state

==================================================

5. MOBILE BOTTOM NAVIGATION

==================================================

At the bottom of the mobile screen create a fixed navigation bar:

Dashboard

Watchlist

Paper Trading

Journal

These must be real clickable navigation items.

Do NOT put every page in bottom navigation.

Other pages should be available through the hamburger menu.

==================================================

6. MOBILE HAMBURGER MENU

==================================================

Hamburger menu should open a proper mobile drawer.

Include:

Dashboard

AI Signals

Watchlist

Paper Trading

Journal

Performance

Pass Plans

Alerts & Brokers

Settings

Profile

Each item must actually navigate to its page.

No dead buttons.

==================================================

7. DESKTOP / LAPTOP LAYOUT

==================================================

For laptop and desktop, follow my supplied desktop reference image.

Do NOT use the mobile layout on desktop.

Desktop structure:

--------------------------------------------------

TOP HEADER

--------------------------------------------------

Left:

StockSense AI

logo/name

subtitle

Center/right:

Market Open / Closed

NIFTY 50

price

change

percentage

Trading mode:

Paper Trading / Live Trading

Right:

Notification

Profile/avatar

User name

--------------------------------------------------

LEFT SIDEBAR

--------------------------------------------------

Dashboard

AI Signals

Watchlist

Paper Trading

Journal

Performance

Pass Plans

Alerts & Brokers

Settings

Profile can be accessed from the profile section.

Sidebar should remain visually similar to my reference screenshot.

--------------------------------------------------

CENTER CONTENT

--------------------------------------------------

Dashboard should contain:

Greeting

AI Market Signal

NIFTY 50 market card

Scan Nifty 50

Budget Stocks

Portfolio Overview

Today's AI Signals

Capital Protection

Active Intraday Surveillance

--------------------------------------------------

RIGHT PANEL

--------------------------------------------------

Quick Actions

Watchlist

Market Status

Connected Brokers

==================================================

8. PROFILE SYSTEM

==================================================

Flow:

LOGIN

↓

PROFILE CREATION

↓

EMAIL VERIFICATION

↓

DASHBOARD

Profile creation:

- Name

- Email

- Profile/avatar

After profile creation:

The profile information must automatically appear in:

- Top-right profile

- Mobile avatar

- Greeting

- Profile page

- User menu

Example:

Good Evening, Usha! 👋

Do NOT hard-code "Usha".

Use the actual logged-in user's profile.

==================================================

9. NOTIFICATION SYSTEM

==================================================

Bell icon must work.

Clicking notification should open a notification panel.

Notifications can include:

- New AI signal

- BUY/SELL signal

- Order executed

- Target hit

- Stop Loss hit

- Broker connection status

- Market open/close

- Risk warning

- Capital protection alert

Use the existing backend notification/alert functionality wherever available.

==================================================

10. WATCHLIST

==================================================

Watchlist must be fully functional.

Include:

- Search

- Nifty 50

- Budget Stocks

- Categories

- Sector filtering

- Stock price

- Change

- Signal

- Confidence

Clicking a stock should open detailed information.

Do not use static fake stock data when backend data is available.

==================================================

11. AI SIGNALS PAGE

==================================================

Create a dedicated AI Signals page.

Include:

- Latest signals

- BUY

- SELL

- AVOID

- Confidence

- Entry

- Stop Loss

- Target

- Risk/Reward

- Technical analysis

- Guard status

- Historical reaction information

Existing scan functionality must continue working.

Include:

- Nifty 50 scan

- Budget stock scan

- Fast Scalp scan

- Streaming scan

- Auto scan

- Confidence threshold

==================================================

12. PAPER TRADING

==================================================

Preserve all existing paper trading functionality.

Include:

- Available balance

- Portfolio

- Open positions

- Buy

- Sell

- Manual order

- Quick order

- Quantity

- Entry price

- Stop Loss

- Target

- Risk/Reward

- Close position

- Trade reason

- Reset paper account

Existing backend APIs must be used.

==================================================

13. PERFORMANCE PAGE

==================================================

Create a proper Performance page.

Include:

Portfolio Overview

- Total Capital

- Current Value

- Invested

- P&L

- Win Rate

- Number of Trades

Then:

ORDERS TABLE

Columns:

Date

Stock

Type

Quantity

Entry

Exit

Status

P&L

Then:

TRADE HISTORY

All completed trades should automatically appear here.

IMPORTANT:

When a new paper trade happens, the Orders/History data must update automatically from the backend.

Do NOT manually hard-code rows.

==================================================

14. JOURNAL PAGE

==================================================

Preserve existing journal functionality.

Include:

- Weekly journal

- Monthly journal

- Signal history

- Trade history

- Performance statistics

Make it responsive.

==================================================

15. PASS PLANS

==================================================

Preserve the existing Pass Plans functionality.

Show available plans and existing plan modal/details.

Buttons must actually work.

==================================================

16. ALERTS & BROKERS

==================================================

Create a proper Alerts & Brokers page.

Broker status must be visible.

Example:

🟢 Angel One — Connected

or

🔴 Angel One — Session Expired

Broker management should be on this dedicated page.

Top bar should only show the current broker status badge.

Alerts should include:

- Browser alerts

- Sound alerts

- Trading alerts

- Telegram alerts where supported

Preserve existing Telegram functionality.

==================================================

17. SETTINGS

==================================================

Create a functional Settings page.

Include existing settings such as:

- Confidence threshold

- Auto scan

- Browser notifications

- Sound alerts

- Trading preferences

- Risk preferences

- Account preferences

Do not create settings that do nothing.

==================================================

18. ACTIVE TRADING SURVEILLANCE

==================================================

This is IMPORTANT.

Dashboard must have an active intraday surveillance card.

Show real-time:

Current P&L

Peak P&L

Locked Profit Floor

Trailing Lock Progress

5-minute reversal indicator

Example:

SAFE

or

WARNING

The values must update dynamically from the existing trading logic/backend where available.

==================================================

19. QUICK ACTIONS

==================================================

Desktop right panel should have:

Quick Actions

- Scan Nifty 50

- Scan Budget Stocks

- Paper Buy

- Paper Sell

- Manual Order

- View Portfolio

- View Journal

Every button must perform a real action or navigate to the correct page.

==================================================

20. MARKET STATUS

==================================================

Show:

Market Open / Closed

NIFTY 50

Current price

Change

Percentage

Use actual backend market data.

Market timing should follow Indian market timing already implemented in the backend.

==================================================

21. LIVE TRADING SAFETY

==================================================

Paper Trading should work independently.

Live Trading should only become available when:

- Broker is connected

- Session is valid

- User explicitly confirms live trading

Do NOT accidentally execute live trades from paper trading buttons.

==================================================

22. EXISTING BACKEND APIs

==================================================

Preserve and integrate the existing endpoints, including where applicable:

/api/stocks

/api/stocks/budget

/api/nifty-status

/api/stock-price/{symbol}

/api/analyze

/api/analyze/stream

/api/paper/buy-sell

/api/paper/close

/api/paper/portfolio

/api/paper/reset

/api/paper/manual-order

/api/journal/weekly

/api/journal/monthly

/api/journal/signals

/api/journal/trades

/api/telegram/test

/api/telegram/status

/api/saas/summary

/api/auth/google

/api/auth/me

Do not break these APIs.

==================================================

23. UI DESIGN

==================================================

Use a professional modern AI trading-terminal style.

Maintain:

- Dark theme

- Glassmorphism

- Rounded cards

- Clear hierarchy

- Green BUY/profit indicators

- Red SELL/loss indicators

- Warning states

- Professional typography

- Clean spacing

BUT do not sacrifice usability for visual effects.

==================================================

24. RESPONSIVE TABLES

==================================================

On mobile, large tables must NOT create horizontal page overflow.

Convert tables into responsive cards where necessary.

For example:

Trade:

NIFTY 50

BUY

Qty: 10

Entry: ₹...

Exit: ₹...

P&L: ₹...

Desktop can use normal tables.

Mobile can use stacked cards.

==================================================

25. RESPONSIVE MODALS

==================================================

All modals must work on mobile.

They should:

- Fit inside viewport

- Scroll vertically when needed

- Have accessible close buttons

- Not overflow horizontally

==================================================

26. NO STATIC SCREENSHOT UI

==================================================

Do NOT implement the reference image as a static image.

Recreate the UI using real:

- React components

- Cards

- Buttons

- Tables

- Navigation

- Charts

- Modals

The reference images are for DESIGN/LAYOUT guidance only.

==================================================

27. IMPORTANT — DO NOT REMOVE MY EXISTING FEATURES

==================================================

Before finishing, compare the new frontend against the existing project.

Make sure these existing features are still available:

- Nifty status

- Stock search

- Budget stocks

- Watchlist

- AI analysis

- Streaming scan

- Auto scan

- Confidence slider

- Paper trading

- Manual trading

- Quick orders

- Position closing

- Portfolio

- Journal

- Weekly stats

- Monthly stats

- Signal history

- Telegram alerts

- Browser alerts

- Sound alerts

- Broker connection

- Google login

- User session

- Pass plans

- Risk controls

- Capital protection

- Trailing stop

- Profit lock

- Historical reaction

- Technical analysis

Nothing should disappear during the redesign.

==================================================

28. FINAL RESPONSIVE TEST

==================================================

Before considering the implementation complete, test:

320px mobile

375px mobile

390px mobile

430px mobile

768px tablet

1024px laptop

1280px laptop

1440px desktop

1920px desktop

Check:

- Header

- Hamburger

- Bottom navigation

- Sidebar

- Dashboard

- Cards

- Tables

- Charts

- Modals

- Profile

- Notifications

- Watchlist

- Trading

- Performance

- Journal

- Settings

There must be NO horizontal scrollbar.

==================================================

FINAL GOAL

==================================================

I do NOT want a generic responsive dashboard.

I want:

MY EXISTING StockSense AI functionality

+

MY REQUESTED FEATURES

+

MY MOBILE REFERENCE LAYOUT

+

MY LAPTOP/DESKTOP REFERENCE LAYOUT

+

FULL RESPONSIVENESS

All combined into one polished, functional application.

Desktop should look like my desktop reference.

Mobile should look like my mobile reference.

Functionality must come from my existing backend.

Do not remove existing features.

Do not replace real functionality with mock data.

Do not leave dead buttons.

Do not create horizontal scrolling.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://market-mosaic-companion.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/75da3338-63e5-4cbc-b868-9208adadbf9b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
