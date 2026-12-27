# ✨ SocialAPP

> **Post. Like. Comment. Connect.**  
> A clean, fast, full-stack mini social feed built with the MERN stack where users can share thoughts, drop images, and engage with posts in real time.

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20bcrypt-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)

---

## 🌐 Live Demo

- **Live-Demo** *(https://social-app-two-livid.vercel.app/)*
- **Frontend:** *(https://social-app-two-livid.vercel.app)*
- **Backend API:** *(https://socialapp-6pnm.onrender.com)*
- **Source Code:** [vyshnavi-kamireddy/SocialAPP](https://github.com/vyshnavi-kamireddy/SocialAPP)

---

## 🚀 Project Overview

**SocialAPP** is a lightweight social media web application designed around simplicity, speed, and instant interaction. Users can create an account, publish text or image updates to a shared public feed, and interact with other users' posts through likes and comments.

Under the hood, the backend uses **cursor-based pagination** to keep feed loading fast and duplicate-free even when new posts arrive in real time, paired with a lean **two-collection MongoDB schema** (`users` and `posts`).

### Key Features
- **Quick Auth** — Sign up and log in with email, username, and password (hashed with `bcryptjs`, secured via 7-day JWT tokens).
- **Flexible Posting** — Share text, an image, or both in a single post. Neither field is mandatory individually.
- **Public Feed** — Browse posts from all users with live like and comment counts.
- **Instant Engagement** — Toggle likes and add comments that reflect right away in the UI, tracking the usernames behind every interaction.
- **Cursor Pagination** — Loads 5 posts at a time using `_id` cursors so scrolling stays smooth with no duplicate entries.
- **Lean Database Design** — Cleanly structured with just two MongoDB collections: `users` and `posts`.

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
