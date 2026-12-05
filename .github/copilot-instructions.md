# Copilot instructions

## Build, test, and lint

- `npm start` starts the Create React App development server.
- `npm test -- --watchAll=false --runInBand` runs the full Jest suite once.
- Run one test file with `npm test -- --watchAll=false --runInBand src/Pages/Checkout/Checkout.test.js`; replace the path with the test file being changed.
- `npm run build` creates the production build. To mirror Vercel's CI behavior, run with `CI=true` (in PowerShell: `$env:CI='true'; npm.cmd run build`).
- There is no standalone lint script. `react-scripts build` runs the configured `react-app` ESLint rules; CI treats ESLint warnings as errors.
- In PowerShell environments where the `npm.ps1` script is blocked, invoke `npm.cmd` instead.
- The workspace configures Microsoft's Playwright MCP server in `.mcp.json` for browser-based UI verification.

## Architecture

- `src/index.js` mounts the app under React Strict Mode, BrowserRouter, and the Redux Provider.
- `src/App.js` scrolls to the top and dispatches the category fetch when the route path changes. `src/RouteConfig/RouteConfig.js` owns the route table and shared header, main content area, and footer.
- `src/app/store.js` combines Redux Toolkit slices. Their root state keys are `product`, `category`, `Cart`, `search`, and `user`; selectors depend on this casing.
- Pages compose UI components and select/dispatch Redux state. Product, category, search, and login requests use `createAsyncThunk`; API URLs are based on `BASE_URL` in `src/CommonUtils/apiurl.js`, and request status values come from `src/CommonUtils/status.js`.
- The app uses DummyJSON product data. Category entries are objects (`slug`, `name`, `url`): use `slug` for product filtering and route paths, and `name` for user-facing text. Product records use the category slug as their `category` string.
- Cart state and totals are persisted to browser `localStorage` by `src/Pages/Cart/CartSlice.js`. Keep cart updates consistent with its totals and persistence helpers. Checkout at `/checkout` is a demo flow only: it does not process payments or send/store delivery details, and a confirmed demo order clears the cart.
- Shared price formatting is provided by `formatPrice` in `src/CommonUtils/commanUnits.js`. Styling is primarily Bootstrap, with component/page CSS alongside the related UI.

## Codebase-specific conventions

- Add or change page paths in `src/RouteConfig/RouteConfig.js`; use React Router `Link`/navigation rather than full-page links for internal routes.
- Keep API request/state transitions in the relevant Redux slice and consume the resulting state in components. The existing status constants include the spelling `STATUS.FAILD`; check the constant before adding status handling.
- Category routes use slugs (for example, `/products/:catname`). Do not render a raw category object as a React child.
- Preserve the established Redux root keys and storage behavior when changing selectors or cart actions; the cart is initialized from localStorage and reducer actions write updates back to it.
