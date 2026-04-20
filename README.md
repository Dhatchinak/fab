# Layvio — MERN Stack Website

> We lay your vision into reality. Apps · Websites · Web Apps

---

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Backend**: Node.js + Express.js
- **Database**: MongoDB Atlas
- **Deploy**: Vercel (frontend) + Render (backend)

---

## Folder Structure

```
layvio/
├── client/                   # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── pages/            # Route pages
│   │   │   ├── Home.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Portfolio.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Admin.jsx
│   │   ├── components/
│   │   │   ├── common/       # Navbar, Footer, Button, Loader
│   │   │   ├── home/         # Hero, Stats, WhatWeDo, WhyUs, CTA
│   │   │   ├── services/     # ServiceCard, PricingCard
│   │   │   ├── portfolio/    # ProjectCard, ProjectFilter
│   │   │   ├── about/        # Story, Team, Mission
│   │   │   ├── contact/      # ContactForm, WhatsAppButton
│   │   │   └── admin/        # Dashboard, InquiryList
│   │   ├── hooks/            # useScrollAnimation, useFetch
│   │   ├── utils/            # api.js, constants.js, helpers.js
│   │   ├── context/          # ThemeContext
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── server/                   # Express Backend
    ├── config/
    │   ├── db.js             # MongoDB connection
    │   └── cloudinary.js     # Image uploads
    ├── models/
    │   ├── Contact.js        # Inquiry schema
    │   ├── Project.js        # Portfolio schema
    │   └── Service.js        # Services schema
    ├── controllers/
    │   ├── contactController.js
    │   ├── projectController.js
    │   └── authController.js
    ├── routes/
    │   ├── contact.js        # POST /api/contact
    │   ├── project.js        # GET/POST /api/projects
    │   ├── service.js        # GET /api/services
    │   └── auth.js           # POST /api/auth/login
    ├── middleware/
    │   ├── auth.js           # JWT protection
    │   ├── errorHandler.js
    │   └── upload.js         # Multer
    ├── index.js              # Entry point
    └── package.json
```

---

## Setup Guide

### Step 1 — Clone & Install

```bash
# Clone the project
git clone https://github.com/yourusername/layvio.git
cd layvio

# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

### Step 2 — Environment Variables

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```

**server/.env**
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/layvio
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@layvio.io
ADMIN_PASSWORD=yourpassword
```

### Step 3 — Run Locally

```bash
# Terminal 1 — Start backend
cd server
npm run dev

# Terminal 2 — Start frontend
cd client
npm run dev
```

Frontend → http://localhost:5173
Backend  → http://localhost:5000

### Step 4 — MongoDB Setup
1. Go to https://mongodb.com/atlas
2. Create free cluster
3. Get connection string
4. Paste in server/.env as MONGO_URI

### Step 5 — Deploy
- **Frontend** → Push client/ to GitHub → Deploy on Vercel
- **Backend** → Push server/ to GitHub → Deploy on Render

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/contact | Submit inquiry |
| GET | /api/contact | Get all inquiries (admin) |
| GET | /api/projects | Get all projects |
| POST | /api/projects | Add project (admin) |
| DELETE | /api/projects/:id | Delete project (admin) |
| GET | /api/services | Get all services |
| POST | /api/auth/login | Admin login |

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | / | Hero, services overview, stats, CTA |
| Services | /services | Detailed services + pricing |
| Portfolio | /portfolio | Projects with filter |
| About | /about | Story, team, mission |
| Contact | /contact | Form + WhatsApp |
| Admin | /admin | Manage inquiries + projects |

---

Built with ❤️ by Layvio
