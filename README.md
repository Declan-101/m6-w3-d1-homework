# Week 7 Day 1 - Theme App

Declan Wilde | WEB403 | December 8, 2026

A React + Redux interface that defaults to light and switches between light and dark using a checkbox. Built with styled-components and styled-theming as required by the homework.

## Run

Node 24 or newer. `npm ci`, then `npm start`. `npm run build` creates `dist/`; `npm test` verifies default light mode, both toggle directions and immutable reducer behaviour.

## Files to explain

- `src/redux/actions.js`: creates the TOGGLE_DARKTHEME action.
- `src/redux/reducers.js`: keeps `{darkTheme:false}` initially, returns a new state when toggled.
- `src/redux/store.js`: creates the shared Redux store.
- `src/main.jsx`: React Redux Provider makes that store available.
- `src/DarkThemeToggle.jsx`: useSelector controls the checkbox; useDispatch sends the toggle action.
- `src/DarkThemeProvider.jsx`: converts Redux state to `{theme: light/dark}` for ThemeProvider.
- `src/App.jsx`: styled-theming maps the theme name to background, card, border and text colours.

## Presentation

Start with the unchecked checkbox and Light theme active badge. Tick Dark theme and point out that the page, cards and text change together. Untick it to return to light. Explain: checkbox event -> action -> reducer -> new Redux state -> provider -> styled component colours. Theme resets to light after reloading, as specified by the default state.

The assignment's architecture is preserved. Vite replaces Create React App only for current build compatibility. Styling and explanatory text are customized.

GitHub: https://github.com/Declan-101/m6-w3-d1-homework
GAP destination: Week 7 Day 1 Homework Submission. Nothing submitted automatically.
