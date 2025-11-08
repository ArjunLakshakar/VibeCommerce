# Vibe Commerce – Mock E‑Com Cart (Shopify‑style UI)

Full‑stack assignment solution with a polished Shopify‑inspired frontend and a clean Express + MongoDB backend.

## Tech
- **Frontend:** React (Vite), TailwindCSS, Redux Toolkit, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **APIs:** REST
- **Bonus:** DB persistence (mock user), robust errors, optional Fake Store API integration

---

## Quick Start

### 1) Backend
```bash
cd backend

npm install
npm run seed        # seeds 8 products into Mongo
npm run dev         
```

Endpoints:
- `GET /api/products`
- `GET /api/cart`
- `POST /api/cart` `{ productId, qty }`
- `PATCH /api/cart/:id` `{ qty }`
- `DELETE /api/cart/:id`
- `POST /api/checkout` `{ name, email }` → receipt + clears cart


### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev     


## Features Covered
- Products grid with **Add to Cart**
- **Cart drawer**: list items, update qty, remove, live total
- **Checkout modal** (name/email) → **Receipt modal** (orderId, timestamp, items, total)
- **Responsive design**
- **Navbar + Hero + Footer** (sticky header, soft shadows)
- **MongoDB persistence** under mock user `demo-user`
- Centralized Express error handling

---

