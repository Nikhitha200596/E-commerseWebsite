# Full-Stack E‑Commerce (React + Node + MongoDB + Stripe)

**Tech choices based on your preferences:**
- **Database:** MongoDB (Mongoose)
- **Payments:** Stripe (safe, globally used, easiest local testing)
- **Hosting (easy path):**
  - Frontend: Vercel or Netlify
  - Backend: Render or Railway
  - MongoDB: MongoDB Atlas (free tier)

**Features**
- Bold colorful + elegant dark styles (theme toggle)
- Auth (JWT), role-based routes (user/admin)
- Products, cart, wishlist, reviews, coupons
- Stripe checkout (test mode) + order creation
- Admin stubs: add/edit products, view orders/users
- Responsive UI, animations (Framer Motion)

---

## Quick Start (Dev)

### 1) Backend
```bash
cd server
cp .env.example .env
# fill in: MONGODB_URI, JWT_SECRET, STRIPE_SECRET, CLIENT_URL
npm i
npm run dev
```

### 2) Frontend
```bash
cd client
cp .env.example .env
# set: VITE_API_BASE (e.g., http://localhost:5000)
npm i
npm run dev
```

### 3) Test Stripe
Use Stripe test cards (e.g., 4242 4242 4242 4242).

---

## Deploy (Easy)
- **Backend**: Push `server` to a repo → Render (or Railway) → add env vars → build `npm i` → run `npm run start`.
- **Frontend**: Push `client` to a repo → Vercel (or Netlify) → set `VITE_API_BASE` to deployed backend URL.
- **DB**: Create a MongoDB Atlas cluster, whitelist Render IP, copy connection string into `MONGODB_URI`.

---

## Folders
- `server/` Node + Express + Mongoose + Stripe + JWT
- `client/` React + Vite + Tailwind + Zustand + Router + Framer Motion
```

