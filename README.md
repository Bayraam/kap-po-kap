<div align="center">

# 🩸 Kap po kap

### Every drop counts.

**Connecting urgent blood appeals, blood drives, and voluntary donors across Bosnia and Herzegovina.**

<br>

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)

![UI Language](https://img.shields.io/badge/UI-EN%20%7C%20BS-b91c1c?style=flat-square)
![Status](https://img.shields.io/badge/status-ready%20for%20testing%20%26%20review-047857?style=flat-square)
![Recovery window](https://img.shields.io/badge/recovery%20window-90%20days-111827?style=flat-square)

<br>

[**Why**](#-why-kap-po-kap) · [**Features**](#-key-features) · [**How it works**](#-how-matching-works) · [**Stack**](#-tech-stack) · [**Get started**](#-getting-started-locally)

</div>

---

## 💔 Why Kap po kap?

When someone urgently needs blood, people lose precious time scrolling through unverified posts, trying to figure out whether a request is still active.

**Kap po kap** replaces scattered chats and social feeds with one focused workflow:

<table>
<tr>
<td width="50%" valign="top">

### 🚨 Clearer triage
Urgent and active appeals show **blood type, city, hospital, deadline and posting age** at a glance.

</td>
<td width="50%" valign="top">

### 🛡️ Moderation & trust
Appeals and blood drives are structured and reviewed, so the platform stays reliable.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔒 Privacy by design
Donor and requester contact details stay protected until an eligible donor responds.

</td>
<td width="50%" valign="top">

### ⏳ Recovery-aware matching
Donors set blood type, city and last donation date, and the **90-day** recovery window is tracked automatically.

</td>
</tr>
</table>

---

## 🧬 What an appeal looks like

```text
┌──────────────────────────────────────────────────┐
│  🚨 URGENT                                        │
│                                                  │
│   Blood type   ▸  0-                             │
│   City         ▸  Sarajevo                       │
│   Hospital     ▸  (hospital name)                │
│   Deadline     ▸  (date)                         │
│   Posted       ▸  2 hours ago                    │
│                                                  │
│                          [ I can donate  🩸 ]    │
└──────────────────────────────────────────────────┘
```

<sub>Illustrative layout. Values are placeholders.</sub>

---

## ✨ Key Features

| | Feature | What it does |
| :-: | --- | --- |
| 🌍 | **Bilingual interface** (`EN` / `BS`) | Instant language switching across navigation, flows and guides. |
| 🧭 | **Blood Hub navigation** | *Blood appeals*, *Blood drives*, *Create an appeal*, *My appeals*, *Donor profile* and *Appeals for me*. |
| 🩺 | **Donor profile & 90-day eligibility** | Tracks blood type, city and last donation date, then calculates eligibility and remaining recovery days. |
| 🎯 | **Matched appeals** (`Appeals for me`) | Shows approved, non-expired appeals that match the donor's blood type and city, excluding their own. |
| 📅 | **Blood drives** | Browse upcoming donation events with city filtering and event details. Creation is managed under admin access. |
| 📚 | **Donor guides** | Practical articles on preparing to donate, the 90-day recovery rule and community support. |

---

## 🔄 How matching works

```mermaid
flowchart LR
    D([🩸 Donor]) --> P[Donor profile<br/>blood type · city · last donation]
    P --> C{90 days<br/>passed?}
    C -- No --> W[⏳ Recovery days remaining]
    C -- Yes --> M[Appeals for me]
    A[(Approved & non-expired<br/>appeals)] --> M
    M --> R([Respond to appeal])
    R --> X[🔓 Contact details revealed]
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React · TypeScript · Vite · Tailwind CSS · React Router |
| **Backend** | Node.js · Express · Session-based authentication |
| **Database** | MySQL |

<details>
<summary><b>📁 Project structure</b></summary>

<br>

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

</details>

---

## ⚡ Getting Started Locally

### 1️⃣ Prerequisites

- **Node.js** (v18+ recommended)
- **MySQL** server running locally

### 2️⃣ Environment setup

Copy `backend/.env.example` to `backend/.env` and adjust the values if needed.

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=kap_po_kap
SESSION_SECRET=change_me_to_a_random_secret
CLIENT_ORIGIN=http://localhost:5173
```

> [!WARNING]
> Never commit `.env` or real secrets. Change `SESSION_SECRET` to a random value.

### 3️⃣ Database setup

Create the MySQL database (e.g. `kap_po_kap`), then import the schema and seed data:

```bash
mysql -u root -p kap_po_kap < database/schema.sql
mysql -u root -p kap_po_kap < database/seed.sql
```

### 4️⃣ Run it

<table>
<tr>
<td width="50%" valign="top">

**Backend**

```bash
cd backend
npm install
node app.js
```

</td>
<td width="50%" valign="top">

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

</td>
</tr>
</table>

Verify a clean production build of the frontend:

```bash
cd frontend
npm run build
```

---

## 📌 Project Status

- ✅ Core features implemented: Auth, Appeals, Donor Profile, Appeals for me, Drives, Admin, Home, About and Articles
- ✅ `EN` / `BS` localization
- ✅ Frontend production build verified (`npm run build`)
- ✅ Documentation standardized and codebase comments cleaned up

---

## ⚕️ Disclaimer

> **Kap po kap** is a coordination and awareness platform. Blood donation is always voluntary and subject to medical screening and approval by authorized healthcare and transfusion institutions.

---

<div align="center">

**Kap po kap, spašavamo živote. 🩸**

</div>