# React + Vite project instructions

## Project

- This workspace is a React 19 JavaScript application built with Vite.
- Run all project commands from `my-react-app/`.
- Application entry points are `src/main.jsx` and `src/App.jsx`.
- Use plain JSX and JavaScript; do not introduce TypeScript unless the user explicitly requests it.
- Keep third-party dependencies unchanged unless the change requires a new package.

## Development commands

- Start the dev server: `npm run dev`
- Lint source files: `npm run lint`
- Create a production build: `npm run build`
- Preview the build: `npm run preview`
- There is currently no test script or test framework in `package.json`; do not claim tests passed unless a test command was actually run.

## Code conventions

- Use ES modules and the existing semicolon-free JSX style.
- Use function components and React Hooks. Import only the hooks that a component needs.
- Keep components small and add reusable components under `src/components/` when the project grows beyond a single screen.
- Derive state from props or other state instead of storing redundant state.
- In state updater functions, use the functional form (for example, `setCount(current => current + 1)`).
- Preserve JSX accessibility: use semantic elements, buttons for actions, label form controls, and provide text alternatives for images.
- Add event handlers and component logic in the component that owns that state.
- Keep data fetching and browser APIs out of presentational components when they can be isolated cleanly.

## Styling

- Prefer the existing CSS files and import `App.css` from `App.jsx` or `index.css` from `main.jsx` only as appropriate.
- Reuse variables from `src/index.css` instead of duplicating colors, fonts, or shadows.
- Use responsive rules consistent with the existing nested CSS and `@media (max-width: 1024px)` breakpoint.
- Do not add Tailwind, CSS-in-JS, or component libraries as part of an unrelated change.

## Assets

- Store application-specific assets in `src/assets/`.
- Store files served directly by URL in `public/`.
- Import bundled assets from `src/assets/` rather than referencing filesystem paths.
- Use meaningful file and component names.

## Changes and verification

- Make the smallest complete change that satisfies the request.
- Add or update relevant imports and exports when adding components or modules.
- Remove unused imports and variables; ESLint must remain clean.
- After implementation, run `npm run lint` and `npm run build` before finishing.
- If a command fails, report the exact error and the files or dependencies involved.
- Do not edit `node_modules/`, `dist/`, generated Vite output, or lockfile contents unless dependency installation or the requested task requires it.
