# ✨ SocialAPP

> **Post. Like. Comment. Connect.**  
> A clean, fast, full-stack mini social feed inspired by **TaskPlanet**, built with the MERN stack for the **3W Full Stack Internship Assignment**.

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20bcrypt-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)

---

## 🌐 Live Demo

- **Frontend:** *(Paste your Vercel / Netlify link here)*
- **Backend API:** *(Paste your Render link here)*
- **Source Code:** [vyshnavi-kamireddy/SocialAPP](https://github.com/vyshnavi-kamireddy/SocialAPP)

---

## 🚀 What It Does

- **Quick Auth** — Sign up and log in with email, username, and password (hashed with `bcryptjs`, secured via JWT).
- **Flexible Posting** — Share a thought, drop an image, or both. Neither field is forced.
- **Public Feed** — Browse posts from everyone with live like and comment counts.
- **Instant Engagement** — Toggle likes and post comments that update the UI right away, tracking the usernames behind every interaction.
- **Smart Pagination** — Cursor-based pagination (`_id` cursor) keeps scrolling smooth with zero duplicate posts.
- **Lean Database** — Built strictly with just **two MongoDB collections**: `users` and `posts`.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Vite, CSS / Bootstrap / MUI |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas, Mongoose |
| **Auth** | JSON Web Tokens (JWT), bcryptjs |
| **Hosting** | Vercel (Frontend), Render (Backend) |

---

## 📁 Folder Structure

```text
SocialAPP/
├── backend/          # Express API, Mongoose models & JWT auth
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/         # React + Vite client
└── README.md
