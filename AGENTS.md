# front-view-app — Frontend

## Stack
- React 19 + TypeScript (Vite)
- React Router v7
- Axios for API calls (withCredentials: true for session cookies)

## Key Config
- `vite.config.ts` — dev server on port 3000 and explicit proxy prefixes to `http://localhost:8080`
- `index.html` — Vite entry point at the project root (`/src/index.jsx`)
- `build/` — production output (kept for the `grc-api` release workflow)

## Auth Flow
1. User logs in via API `/login` (sets `JSESSIONID` cookie)
2. All subsequent requests include cookie automatically
3. API returns 401 if session invalid → redirect to login
4. When user logs in the back-end will determine if they have admin rights or not and save that in the back-end session, so some of the API endpoints/methods will check for the role of a user

## Adding API Endpoints
1. Check `grc-api` for new DTOs/endpoints
2. Update `src/api/*.ts` service layer
3. Update TypeScript interfaces to match API response
4. Test with dev servers running

## Scripts
- `npm start` — Vite dev server (port 3000)
- `npm run build` — production build to `build/`
- `npm run preview` — serve the production build locally
- `npm test` — Vitest (single run)
- `npm run typecheck` — `tsc --noEmit`
- `npm run server` — json-server mock (port 13000)