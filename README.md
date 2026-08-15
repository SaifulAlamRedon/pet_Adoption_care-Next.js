# PawSellers — Next.js Frontend

A full-featured pet adoption platform frontend built with **Next.js 14 App Router**, **TailwindCSS**, and **Axios**.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS** — custom warm dark theme
- **Axios** — 14 API calls covering GET, POST, PUT, PATCH, DELETE
- **Lucide React** — icons

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# Edit .env.local — set NEXT_PUBLIC_API_URL to your NestJS backend

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Make sure your NestJS backend is running on `http://localhost:3002`.

---

## Routes & Rendering

| Route | Rendering | Description |
|---|---|---|
| `/` | **SSR** | Landing page with stats |
| `/login` | **CSR** | Login form |
| `/register` | **CSR** | Registration form |
| `/dashboard` | **SSR** | Overview with real-time stats |
| `/dashboard/pets` | **SSR + CSR** | Pet listings with client-side filters |
| `/dashboard/pets/new` | **CSR** | Create pet form |
| `/dashboard/pets/[petId]` | **SSR Dynamic** | Pet detail + edit form |
| `/dashboard/applications` | **SSR + CSR** | Applications with approve/reject |
| `/dashboard/payments` | **CSR** | Payment history + create modal |
| `/sellers` | **SSR** | All sellers list |
| `/sellers/[id]` | **SSR Dynamic** | Seller profile with pets |

---

## Axios API Calls (14 total)

| # | Method | Endpoint | Page |
|---|---|---|---|
| 1 | POST | `/sellers/register` | `/register` |
| 2 | POST | `/sellers/login` | `/login` |
| 3 | GET | `/sellers/pets` | `/dashboard/pets` (SSR + CSR filter) |
| 4 | GET | `/sellers/pets/:id` | `/dashboard/pets/[petId]` (SSR) |
| 5 | POST | `/sellers/pets` | `/dashboard/pets/new` |
| 6 | PUT | `/sellers/pets/:id` | `/dashboard/pets/[petId]` |
| 7 | PATCH | `/sellers/pets/:id/status` | PetCard + Edit form |
| 8 | DELETE | `/sellers/pets/:id` | PetCard + Edit form |
| 9 | GET | `/sellers/applications` | `/dashboard/applications` (SSR) |
| 10 | PATCH | `/sellers/applications/:id` | Applications approve/reject |
| 11 | POST | `/sellers/payments` | `/dashboard/payments` modal |
| 12 | GET | `/sellers/payments` | `/dashboard/payments` |
| 13 | GET | `/sellers` | `/sellers` (SSR) |
| 14 | GET | `/sellers/:id` | `/sellers/[id]` (SSR dynamic) |

---

## Authentication

- JWT token stored in `localStorage` and a browser cookie
- Cookie allows SSR pages to read the token via `next/headers`
- Auto-redirect to `/login` on 401 responses
- `clearAuth()` on logout clears both storage and cookie

---

## Project Structure

```
pet-sellers/
├── app/
│   ├── layout.tsx               # Root layout + fonts
│   ├── globals.css              # Tailwind + custom styles
│   ├── page.tsx                 # Landing (SSR)
│   ├── login/page.tsx           # Login (CSR)
│   ├── register/page.tsx        # Register (CSR)
│   ├── dashboard/
│   │   ├── layout.tsx           # Sidebar layout
│   │   ├── page.tsx             # Overview (SSR)
│   │   ├── pets/
│   │   │   ├── page.tsx         # List (SSR)
│   │   │   ├── PetsClientView   # Filter grid (CSR)
│   │   │   ├── new/page.tsx     # Create (CSR)
│   │   │   └── [petId]/         # Edit (SSR + CSR)
│   │   ├── applications/        # SSR + CSR
│   │   └── payments/            # CSR
│   └── sellers/
│       ├── page.tsx             # SSR
│       └── [id]/page.tsx        # SSR dynamic
├── components/
│   ├── Sidebar.tsx
│   ├── PetCard.tsx
│   └── StatsCard.tsx
├── lib/
│   ├── axios.ts                 # All API calls
│   ├── auth.ts                  # CSR auth helpers
│   └── server-auth.ts           # SSR cookie reader
└── types/index.ts               # TypeScript interfaces
```
# pet_Adption_care-Next.js
# pet_Adoption_care-Next.js
