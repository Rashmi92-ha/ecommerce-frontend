# E-Commerce Frontend

React storefront and admin panel for the E-Commerce project.

- **Live app:** https://YOUR-APP.vercel.app
- **Backend repo:** https://github.com/YOUR-USERNAME/ecommerce-backend

> The backend runs on a free Render instance, so the first load after a quiet period can take about a minute.

## Features
- Register, log in, session restored on refresh
- Product list with search, category and price filters, sorting, and pagination (kept in the URL)
- Product details, shopping cart, checkout (cash on delivery), order history with status timeline and cancellation
- Admin panel: product create, edit, delete, and order status management
- Loading, empty, and error states; client-side form validation; responsive layout

## Tech stack
React (Vite), Tailwind CSS, React Router, Redux Toolkit, Axios, react-hot-toast

## Project structure
```
src/
├── components/   reusable UI (Navbar, ProductCard, Pagination, forms...)
├── pages/        screens (shop, cart, checkout, orders, admin/...)
├── hooks/        useAuth, useCart, useFetch
├── redux/        store, auth slice, cart slice
├── services/     Axios instance and API calls
└── utils/        formatting and order status helpers
```

## Getting started
1. Clone the repo and run `npm install`
2. Copy `.env.example` to `.env` and set `VITE_API_URL` (for example `http://localhost:5000/api`)
3. Start the backend, then run `npm run dev` (http://localhost:5173)

## Environment variables
| Variable | Description |
|---|---|
| VITE_API_URL | Base URL of the API, ending in `/api` |

## Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |

## Highlights
- Centralized Axios instance: attaches the token, normalizes errors, signs out on expired tokens
- Route guards for logged-in users, guests, and admins (the backend enforces roles as well)
- Server is the source of truth for cart totals and order prices
- `useFetch` hook ignores stale responses to avoid race conditions

## Screenshots
Add images to `docs/screenshots/` and link them here.

## Deployment
Hosted on Vercel. Set `VITE_API_URL` before building. `vercel.json` rewrites all routes to `index.html` so deep links work.

## Author
Rashmi KS
