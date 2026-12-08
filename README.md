# Nested Tabs UI Upgrade

Runnable HTML/CSS/JavaScript recreation of the uploaded 11.53-second video titled **NESTED TABS UI UPGRADE**.

## What appears in the video
The page has a white/lavender background, blue heading, and two compact tab demonstrations:
- BASIC NESTED TABS
- PREMIUM NESTED TABS

Both show a horizontal pill-shaped main tab selector with **Basic** and **Advanced**. When Advanced is selected, a second-level selector appears with **Solo** and **Team**. The premium version uses a blue-to-purple gradient active state and a more polished nested-tab treatment. The video shows the nested options appearing below the Advanced tab; in later frames the premium nested options appear integrated visually within the selected Advanced pill.

## Screen-derived code
The video includes small dark code panels below the UI. Individual lines are too small to read reliably at 720×1280, so no exact source snippet is claimed or fabricated. The project is a fresh implementation based on the visible UI, labels, and tab behaviour.

## Implemented behaviour
- Basic and Advanced main tabs are clickable.
- Selecting Advanced reveals the nested Solo / Team tabs.
- Selecting Solo or Team changes the selected nested tab and content panel.
- Returning to Basic hides the nested selector.
- Basic and Premium examples maintain independent state.
- Keyboard support: Left / Right arrows, Home and End.
- Accessible tab roles, selected states and focus handling.
- Responsive layout and reduced-motion support.

## Files
```text
nested-tabs-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Run locally
Open `index.html` in a browser, or run:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Scope
This is a standalone front-end demo. The tab state and content are local to the browser page; there is no backend or saved user preference.
