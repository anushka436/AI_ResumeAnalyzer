# AI Resume Analyzer

A production-ready SaaS web application that analyzes resumes against job descriptions using intelligent keyword matching. Upload your resume (PDF/DOCX), paste a job description, and get an instant match score with actionable suggestions.

## Tech Stack

| Layer    | Technology                        |
| -------- | --------------------------------- |
| Frontend | React · Vite · Tailwind CSS v3    |
| Backend  | Node.js · Express · JWT Auth      |
| Database | PostgreSQL · Prisma ORM           |
| Upload   | Multer (PDF / DOCX)               |
| Parsing  | pdf-parse · mammoth               |

## Features

- **JWT Authentication** — Signup, login, protected routes
- **Resume Upload** — PDF and DOCX support (max 10 MB)
- **Keyword Analysis** — Match score (0–100), strengths, weaknesses
- **History** — View and manage past analyses
- **Dark Mode** — Light/dark theme with system preference detection
- **Toast Notifications** — Success/error feedback
- **Skeleton Loaders** — Loading state placeholders
- **Responsive Design** — Works on desktop and mobile

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **PostgreSQL** running locally

### 1. Clone & Install

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 2. Configure Environment

Copy the example env file and update with your PostgreSQL credentials:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/resume_analyzer?schema=public"
JWT_SECRET="your-secure-random-secret"
```

### 3. Set Up Database

```bash
cd server
npx prisma migrate dev --name init
```

### 4. Run

```bash
# Terminal 1 — Backend
cd server
npm run dev          # http://localhost:5000

# Terminal 2 — Frontend
cd client
npm run dev          # http://localhost:5173
```

Open **http://localhost:5173** in your browser.

## API Endpoints

### Auth

| Method | Path               | Description         |
| ------ | ------------------ | ------------------- |
| POST   | `/api/auth/signup`  | Register new user   |
| POST   | `/api/auth/login`   | Login, get JWT      |
| GET    | `/api/auth/me`      | Get current user    |

### Resume (Protected)

| Method | Path                        | Description             |
| ------ | --------------------------- | ----------------------- |
| POST   | `/api/resume/upload`        | Upload resume + analyze |
| GET    | `/api/resume/analyses`      | List user's analyses    |
| GET    | `/api/resume/analyses/:id`  | Get single analysis     |
| DELETE | `/api/resume/analyses/:id`  | Delete an analysis      |

## Project Structure

```
ai-resume-analyzer/
├── server/
│   ├── prisma/schema.prisma
│   ├── src/
│   │   ├── index.js
│   │   ├── config/db.js
│   │   ├── middleware/auth.js, upload.js
│   │   ├── controllers/authController.js, resumeController.js
│   │   ├── routes/auth.js, resume.js
│   │   └── services/analyzer.js, fileParser.js
│   └── uploads/
├── client/
│   ├── src/
│   │   ├── context/ThemeContext, AuthContext, ToastContext
│   │   ├── components/Navbar, Sidebar, DashboardLayout, ...
│   │   └── pages/Landing, Login, Signup, Dashboard, Results, History
│   └── ...
└── README.md
```

## License

MIT — see [LICENSE](LICENSE) for details.
