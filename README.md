# Kap po kap

**Connecting urgent blood appeals, blood drives, and voluntary donors across Bosnia and Herzegovina.**

[![Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20Node.js%20%7C%20Express%20%7C%20MySQL-b91c1c?style=flat-square)](#tech-stack)
[![Languages](https://img.shields.io/badge/UI%20Language-EN%20%7C%20BS-111827?style=flat-square)](#key-features)
[![Status](https://img.shields.io/badge/Status-Ready%20for%20Testing%20%26%20Review-047857?style=flat-square)](#project-status)

> **Kap po kap** is a full-stack web platform built to make blood requests and voluntary donations faster, clearer, and safer without scattering life critical appeals across chats and social feeds.

---

## Why Kap po kap?

When someone urgently needs blood, people often lose precious time scrolling through unverified posts or trying to tell if a request is still active. **Kap po kap** brings everything into one focused workflow:

- **Clearer triage:** Urgent and active appeals show blood type, city, hospital, deadline, and posting age at a glance.
- **Moderation & trust:** Appeals and blood drives are structured and reviewed so the platform stays reliable.
- **Privacy by design:** Donor and requester contact details stay protected until an eligible donor responds.
- **Recovery-aware matching:** Donors set their blood type, city, and last donation date, with automatic tracking of the **90-day** post-donation recovery window.

---

## Key Features

- **Bilingual Interface (`EN` / `BS`):** Instant language switching across navigation, flows, and guides.
- **Blood Hub Navigation:** Dedicated access to *Blood appeals*, *Blood drives*, *Create an appeal*, *My appeals*, *Donor profile*, and *Appeals for me*.
- **Donor Profile & 90-Day Eligibility:** Tracks blood type, city, and last donation date to calculate donation eligibility and remaining recovery days.
- **Matched Appeals (`Appeals for me`):** Surfaces approved, non-expired appeals matching the donor's blood type and city (excluding the user's own appeals).
- **Blood Drives:** Browse upcoming donation events with city filtering, view event details, and manage creation under admin access.
- **Donor Guides:** Practical articles covering preparation before donating, the 90-day recovery rule, and community support.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, React Router |
| **Backend** | Node.js, Express, Session-based Authentication |
| **Database** | MySQL |

---

## Project Structure

```text
kap-po-kap/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── admin.js
│   │   ├── appeals.js
│   │   ├── auth.js
│   │   ├── donor.js
│   │   └── drives.js
│   ├── shared/
│   │   └── canDonate.js
│   ├── .env
│   ├── .env.example
│   ├── app.js
│   ├── db.js
│   └── package.json
├── database/
│   ├── schema.sql
│   └── seed.sql
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── types/
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
└── README.md
```

---

## Getting Started Locally

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MySQL** server running locally

### 2. Environment Setup
Copy `backend/.env.example` to `backend/.env` and update values if needed (never commit `.env` or real secrets):

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=kap_po_kap
SESSION_SECRET=change_me_to_a_random_secret
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Database Setup
Create the MySQL database (e.g., `kap_po_kap`), then import the schema and seed data from `database/`:

```bash
mysql -u root -p kap_po_kap < database/schema.sql
mysql -u root -p kap_po_kap < database/seed.sql
```

### 4. Run Backend & Frontend

**Backend:**

```bash
cd backend
npm install
node app.js
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

To verify a clean production build on the frontend:

```bash
cd frontend
npm run build
```

---

## Project Status

- Core features (Auth, Appeals, Donor Profile, Appeals for me, Drives, Admin, Home, About, Articles) and `EN` / `BS` localization are implemented.
- Verified frontend production build (`npm run build`), standardized documentation, and cleaned codebase comments.

---

## Disclaimer

**Kap po kap** is a coordination and awareness platform. Blood donation is always voluntary and subject to medical screening and approval by authorized healthcare and transfusion institutions.