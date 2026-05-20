# Team Task Manager — Web

React + Vite + Tailwind + React Router + Axios.

## Scripts

- `npm run dev` — Vite dev server (default `http://localhost:5173`)
- `npm run build` — production bundle
- `npm run preview` — preview production build

## Environment

Copy `.env.example` to `.env` when you need a non-default API base.

- **Dev (default):** leave `VITE_API_URL` unset; the Vite dev server proxies `/api` to the backend on port `5000`.
- **Production / custom:** set `VITE_API_URL` to your API root, e.g. `https://api.example.com/api` (no trailing slash).

## Auth

JWT is persisted in `localStorage` under `ttm_access_token`. Logout clears the token and client state.
