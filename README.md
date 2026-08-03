# 🏛️ Student Assistance & College Admin Portal

[![React](https://img.shields.io/badge/Frontend-React%2018-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC.svg)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-339933.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20%2F%20Mongoose-47A248.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](#license)

An end-to-end full-stack web application designed for higher education institutions. The portal features Government Autonomous Institution branding, a public-facing portal for prospective students, interactive course syllabi, fee schedules with an estimator, live notice circulars, a dedicated **Student Portal**, a comprehensive **Admin Management Dashboard**, and an **AI-powered 24/7 Student Assistant Chatbot**.

Developed by **[Anindya Ingle](https://github.com/anindyaingle20)**.

---

## 🌟 Key Features

### 🏢 Public College Portal
- **Government Institutional Branding**: Professional header with emblem badge, NIRF Grade A+ rating, and ticker circulars bar.
- **Academic Programs**: Detailed course catalog across CSE, IT, ECE, and Mechanical departments.
- **Online Admission Portal**: Online application form with instant reference application ID generation and eligibility criteria.
- **Cutoff Estimator**: Interactive eligibility probability calculator based on Class 12th percentage scores.
- **Course Syllabus Hub**: Searchable and filterable curriculum catalog by department and semester with downloadable PDF syllabi.
- **Fee Dues & Estimator**: Transparent fee breakdown (Tuition, Exam, Library, Hostel, Bus) with net fee calculator.
- **Notice Board**: High-priority circulars and official announcement board.

### 🤖 AI Student Assistant Chatbot
- Floating interactive AI chatbot accessible anywhere on the portal.
- Knowledge base engine providing instant 24/7 automated answers regarding admissions, fees, syllabus, contacts, and campus facilities.
- Pre-built quick action query chips and voice prompt suggestions.

### 🎓 Student Dashboard (`/student`)
- Personal student profile tracking (Student ID, Department, Enrolled Courses).
- Live admission application status tracking (`Approved`, `Pending`, `Under Review`).
- Semester fee receipts and payment status.
- Direct access to enrolled course modules and AI query assistant.

### 🛡️ Faculty & Admin Control Desk (`/admin`)
- **System Metrics Overview**: Total application counts, pending reviews, approved seats, and published notices.
- **Admissions Management**: Review, Approve, or Reject student applications with custom admin remarks.
- **Notice Publisher**: Publish urgent or general announcements to the live ticker and notice board.
- **Syllabus Manager**: Register new courses, credit points, and module topics.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide Icons, React Router DOM v7, Axios
- **Backend**: Node.js, Express.js, JWT (JSON Web Tokens), BcryptJS
- **Database**: MongoDB with Mongoose ODM (includes high-reliability in-memory fallback for offline/local environments)
- **Deployment**: Vite build client, Express API server

---

## 📁 Project Structure

```
FINAL YEAR PROJECT/
├── client/                     # Frontend React + Vite Application
│   ├── src/
│   │   ├── components/        # Navbar, Footer, ChatbotWidget, ProtectedRoute
│   │   ├── context/           # AuthContext (JWT Authentication state)
│   │   ├── pages/             # Home, Admissions, Syllabus, Fees, Notices, Login, Register, Dashboards
│   │   ├── App.jsx            # Main Router setup
│   │   ├── index.css          # Tailwind CSS directives & custom styles
│   │   └── main.jsx           # React DOM Entry
│   ├── package.json
│   └── vite.config.js
└── server/                     # Backend Node.js + Express API Server
    ├── config/                # Database connection & fallback
    ├── middleware/            # Auth & Admin protection middleware
    ├── models/                # User, Admission, Syllabus, Fee, Notice models
    ├── routes/                # Auth, Admission, Syllabus, Fee, Notice, Chatbot API routes
    ├── server.js              # Main Express Server
    └── package.json
```

---

## 🚀 Getting Started & Setup

### Prerequisites
- **Node.js** (v18.x or higher)
- **npm** (v9.x or higher)
- **MongoDB** (Optional - server defaults to high-reliability fallback if local MongoDB service is not running)

### 1. Installation

Clone the repository:
```bash
git clone https://github.com/anindyaingle20/FINAL-YEAR-PROJECT.git
cd FINAL-YEAR-PROJECT
```

### 2. Backend Setup
```bash
cd server
npm install
npm start
```
The server will start on **`http://localhost:5000`**.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
npm run dev
```
The client will start on **`http://localhost:5173`**.

---

## 🔑 Demo Login Credentials

For quick testing during review or demonstration:

| Portal Role | Email Address | Password |
| :--- | :--- | :--- |
| **Admin / Faculty** | `admin@college.edu` | `admin123` |
| **Student** | `rahul@student.edu` | `student123` |

---

## 📡 Key API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server status check |
| `POST` | `/api/auth/register` | Register new student account |
| `POST` | `/api/auth/login` | Authenticate user & receive JWT |
| `GET` | `/api/admissions` | Fetch admission applications |
| `POST` | `/api/admissions` | Submit online admission application |
| `PUT` | `/api/admissions/:id` | Update admission status (Admin) |
| `GET` | `/api/syllabus` | Filterable course syllabus list |
| `POST` | `/api/syllabus` | Add new course syllabus (Admin) |
| `GET` | `/api/fees` | Get course fee structures |
| `GET` | `/api/notices` | Fetch official notice circulars |
| `POST` | `/api/notices` | Publish new notice (Admin) |
| `POST` | `/api/chatbot/query` | Query AI Student Assistant |

---

## 👤 Author

Developed with ❤️ by **Anindya Ingle**
- **GitHub**: [@anindyaingle20](https://github.com/anindyaingle20)
- **Project Repository**: [FINAL-YEAR-PROJECT](https://github.com/anindyaingle20/FINAL-YEAR-PROJECT.git)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).