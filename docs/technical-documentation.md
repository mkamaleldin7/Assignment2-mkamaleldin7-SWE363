# Technical Documentation – Assignment 2 (Redone)

## Interactive Features
- **Tabs**: Simple show/hide toggling via `.is-hidden` class. Last active tab is stored in `localStorage`.
- **Greeting**: Prepend time-based greeting; button to set and persist username.
- **Theme**: Toggle button sets `data-theme="dark"` and persists preference.
- **Projects**: Live text search + category filter buttons (`data-tags` on cards). Empty state shown when no results.
- **Form**: Inline validation (name, email, message) with inline error messages and status text.

## Data Handling
- `localStorage` used for theme, username, and last active tab.

## Styling
- Restores original visual feel (gradient background, cards) with robust constraints:
  - Project logos: `64x64` with `object-fit: contain`.
  - Responsive grid using `auto-fit, minmax`.
  - Buttons and inputs styled for clarity.

## Error Handling & Feedback
- Form shows inline errors and status text.
- Project list shows an empty-state message if filters/search hide everything.

## Accessibility
- Buttons have clear labels; status region uses `aria-live="polite"`.
- Color tokens allow future contrast tweaks.

## How to Run
Open `index.html` directly in a browser.

## Future Work
- Optional: fetch a public API (e.g., quotes) with loading + retry states.
