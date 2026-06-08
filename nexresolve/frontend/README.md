# NexResolve — Complaint Management System

A modern, full-stack complaint management platform built with **React**, **Node.js/Express**, and **MongoDB**. Users can submit and track complaints; admins can manage, update, and analyze them.

---

## 📁 Project Structure

```
nexresolve/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, login, get me
│   │   ├── complaintController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT protect + role authorization
│   │   └── errorHandler.js     # Global error handler
│   ├── models/
│   │   ├── User.js             # User schema (name, email, password, role)
│   │   └── Complaint.js        # Complaint schema with auto-ID
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   └── generateToken.js    # JWT token helper
│   ├── .env                    # Environment variables
│   ├── package.json
│   └── server.js               # Entry point
│
├── frontend/                   # React + Tailwind CSS
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── ConfirmDialog.js
│   │   │   │   ├── EmptyState.js
│   │   │   │   ├── Loader.js
│   │   │   │   ├── Modal.js
│   │   │   │   ├── Pagination.js
│   │   │   │   ├── StatCard.js
│   │   │   │   └── StatusBadge.js
│   │   │   └── layout/
│   │   │       ├── DashboardLayout.js
│   │   │       └── Sidebar.js
│   │   ├── context/
│   │   │   ├── AuthContext.js  # Auth state + login/logout/register
│   │   │   └── ToastContext.js # Global toast notifications
│   │   ├── hooks/              # (extend with custom hooks)
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.js
│   │   │   │   └── Register.js
│   │   │   ├── user/
│   │   │   │   ├── UserDashboard.js
│   │   │   │   ├── SubmitComplaint.js
│   │   │   │   ├── MyComplaints.js
│   │   │   │   ├── ComplaintDetail.js
│   │   │   │   └── Profile.js
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.js
│   │   │   │   ├── AdminComplaints.js
│   │   │   │   ├── AdminUsers.js
│   │   │   │   └── Analytics.js
│   │   │   └── Home.js
│   │   ├── routes/
│   │   │   └── ProtectedRoute.js  # PrivateRoute, AdminRoute, PublicRoute
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance with interceptors
│   │   │   ├── complaintService.js
│   │   │   └── userService.js
│   │   ├── App.js
│   │   └── index.js
│   ├── .env
│   ├── package.json
│   └── tailwind.config.js
│
├── package.json                # Root — runs both concurrently
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm v9+

---

### 1. Clone & Install

```bash
# Install root devDependencies (concurrently)
npm install

# Install backend and frontend dependencies
npm run install:all
```

---

### 2. Configure Environment Variables

**Backend** — edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/nexresolve
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Frontend** — edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

---

### 3. Create Admin Account

Register normally via `/register`, then manually set `role: "admin"` in MongoDB:

```js
// In MongoDB shell or Compass
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

Or use MongoDB Compass to edit the document directly.

---

### 4. Run the Application

```bash
# Run both backend + frontend simultaneously
npm run dev
```

Or run separately:
```bash
# Terminal 1 — Backend (port 5000)
npm run start:backend

# Terminal 2 — Frontend (port 3000)
npm run start:frontend
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 API Reference

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Private | Get current user info |

### Complaints
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/complaints` | User | Submit a complaint |
| GET | `/api/complaints/my` | User | Get own complaints |
| GET | `/api/complaints/:id` | Private | Get single complaint |
| GET | `/api/complaints` | Admin | Get all complaints |
| GET | `/api/complaints/analytics` | Admin | Get analytics data |
| PUT | `/api/complaints/:id/status` | Admin | Update status + note |
| DELETE | `/api/complaints/:id` | Admin | Delete complaint |

### Users
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users` | Admin | Get all users |
| GET | `/api/users/dashboard` | User | User dashboard stats |
| GET | `/api/users/admin-dashboard` | Admin | Admin dashboard stats |
| PUT | `/api/users/:id` | Private | Update user profile |
| DELETE | `/api/users/:id` | Admin | Delete user |

---

## 🗄️ Database Models

### User
```
name, email, password (hashed), role (user/admin),
phone, department, isActive, createdAt, updatedAt
```

### Complaint
```
complaintId (auto: NXR-00001), title, description,
category, priority, status, userId (ref), adminNote,
resolvedAt, createdAt, updatedAt
```

---

## 🛡️ Security
- Passwords hashed with **bcryptjs** (salt rounds: 10)
- **JWT** authentication (7-day expiry by default)
- Protected routes with role-based middleware
- Global error handling with proper HTTP status codes
- Input validation on all endpoints

---

## ✨ Features Summary

**Users**
- Register & login with JWT
- Submit complaints with category & priority
- View, search, and filter own complaints
- Detailed complaint view with status timeline
- Edit profile (name, phone, department)

**Admins**
- Full complaint management (view, filter, update status, delete)
- Add admin notes when updating status
- Manage all users (edit roles, delete)
- Dashboard with resolution rate
- Analytics with monthly trends, category/priority/status breakdowns

---

## 🧱 Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS, React Router v6 |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Dev | nodemon, concurrently |

---

## 📝 Notes
- The `proxy` field in `frontend/package.json` proxies API calls to `localhost:5000` during development.
- For production, build the frontend (`npm run build --prefix frontend`) and serve it from the backend or a CDN.
- All complaint IDs are auto-generated in the format `NXR-00001`.