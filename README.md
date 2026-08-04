# 💬 Forum

**A full-stack community forum platform** where users can create posts, participate in discussions, follow other users, send messages, and interact with content through likes, comments, and notifications.

Orum focuses on **community engagement**, **real-time interaction**, and **content discovery** — built using React, Node.js, and MongoDB.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-green)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-Active%20Development-orange)

---

## 📖 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Overview](#-api-overview)
- [Roles & Permissions](#-roles--permissions)
- [Future Improvements](#-future-improvements)
- [License](#-license)

---

## ✨ Features

### 📝 Forum System
- Create, edit, and delete posts
- Markdown support for rich content
- Categories, tags, and images

### 👍 Engagement
- Like / dislike voting system
- Threaded comments
- Activity feed and engagement tracking

### 🔍 Content Discovery
- Trending / Popular / New feeds
- Category browsing
- Full-text search across posts

### 👤 User Profiles
- Custom avatars and bios
- Follow / unfollow users
- Follower & following counts

### 🔔 Notifications
Notifications for:
- Likes
- Comments
- Follows

### 💬 Messaging
- Direct messaging between users
- Private conversations

### 📊 Leaderboard & Stats
- Top contributors leaderboard
- Personal engagement statistics

### 🛠 Moderation & Admin Tools
- Admin dashboard
- Content reporting system
- Moderator actions

### 📁 File Uploads
- Image uploads using Multer
- Static file serving

### 🌙 Theme Support
- Dark / Light mode toggle

---

## 🛠 Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Development & build tool |
| React Router v7 | Client-side routing |
| Axios | API requests |
| @uiw/react-md-editor | Markdown editor |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | REST API server |
| MongoDB | Database |
| Mongoose | ODM |
| Multer | File upload handling |
| Nodemailer | Email notifications |
| Nodemon | Development auto restart |

---

## 📂 Project Structure

```
orum/
│
├── client/                # React frontend (Vite)
│   └── src/
│       ├── api/           # Axios configuration
│       ├── components/    # UI components
│       ├── context/       # AuthContext & ThemeContext
│       ├── pages/         # Application pages
│       └── utils/         # Helper utilities
│
└── Server/                # Express backend
    ├── config/            # Database & mail configuration
    ├── models/            # Mongoose schemas
    ├── routes/            # API routes
    ├── middleware/        # Authentication middleware
    └── uploads/           # Uploaded images/files
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have:
- Node.js 18+
- MongoDB (local or Atlas)

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd orum
```

### 2️⃣ Start Backend

```bash
cd Server
npm install
npm run dev
```

Backend runs at: `http://localhost:5000`

### 3️⃣ Start Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔧 Environment Variables

Create a `.env` file inside the `Server/` directory:

```env
MONGO_URI=mongodb://localhost:27017/orum
PORT=5000
EMAIL_USER=your-email@example.com
EMAIL_PASS=your-email-password
```

---

## 🔗 API Overview

| Endpoint | Description |
|---|---|
| `/api/auth` | Authentication |
| `/api/forum` | Post CRUD operations |
| `/api/comments` | Comments system |
| `/api/categories` | Browse post categories |
| `/api/search` | Search posts |
| `/api/users` | Profiles & follow system |
| `/api/notifications` | User notifications |
| `/api/report` | Report content |
| `/api/admin` | Admin panel |
| `/api/mod` | Moderator actions |
| `/api/upload` | Image/file uploads |

---

## 👥 Roles & Permissions

| Role | Permissions |
|---|---|
| **User** | Posts, comments, messaging, profiles |
| **Moderator** | Content moderation tools |
| **Admin** | User management, reports, bans |

---

## 📌 Future Improvements

- [ ] Real-time notifications (WebSockets)
- [ ] Rich post formatting tools
- [ ] Advanced moderation analytics
- [ ] Mobile UI improvements

---

## 📄 License

This project is licensed under the **MIT License**.

---

<p align="center">Built with ❤️ using React, Node.js, and MongoDB — where communities come to talk.</p>
