# Assignment 2 – Interactive Features

Enhanced portfolio with interactivity, data handling, animations-lite, error feedback, and AI documentation.

## Features
- Tabs: switch between About / Projects / Contact without page reload
- Personalized greeting with stored username (localStorage)
- Theme toggle (light/dark) with persistence
- Project search + category filters with empty state
- Inline form validation and success status
- Responsive layout (grid/cards), constrained logos

## Structure
```
assignment-2/
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/   # use your images here
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore
```

## Run Locally
Open `index.html` in your browser.

## Notes
- No flaky fade animations; simple show/hide for reliability.
- Images are size-capped to prevent layout breakage.
