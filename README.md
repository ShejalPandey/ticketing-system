# 🎟️ LeapScholar IT Support Ticketing System

![System Screenshot](./screenshot.png)

A full-stack enterprise IT support ticketing system built with a Java Spring Boot backend and a highly polished, responsive Next.js frontend. Designed to simulate real-world scenarios in customer service, featuring role-based access control, real-time animated workflow visualizations, and extensive ticket management features.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.0-blue?logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css)
![Java Spring Boot](https://img.shields.io/badge/Spring_Boot-3.4-6DB33F?logo=spring-boot)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15.0-4169E1?logo=postgresql)

## ✨ Key Features

### 🔐 Authentication & Roles
- **JWT-based Authentication**: Secure login and session management.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `USER`, `SUPPORT_AGENT`, and `ADMIN`.
- **Privacy Enforcement**: Users only see their own tickets, agents see team queues, and admins oversee everything.

### 📊 Interactive Dashboards
- **User Portal**: Create tickets, view ticket history, and track status seamlessly.
- **Admin Panel**: Manage all platform users, reassign tickets, and monitor overall health via analytics.
- **Live Workflow Engine**: View the ticketing lifecycle through an interactive, custom-built animated SVG engine depicting live state machines.

### 🎫 Complete Ticket Lifecycle
- **Status Tracking**: Tickets flow through `OPEN` → `IN_PROGRESS` → `RESOLVED` → `CLOSED`.
- **Prioritization Engine**: Flag tickets as `LOW`, `MEDIUM`, `HIGH`, or `URGENT`.
- **Search & Filters**: Instantly query tickets by subject, ID, status, priority, or assignee.
- **Threaded Comments**: Real-time communication between users and agents.
- **Rating System**: Users can rate (1-5 stars) and leave feedback on resolved tickets.

### 🔔 In-App Notifications
- **Real-time Sync**: Actions like ticket creation, reassignment, and status changes instantly trigger in-app bell notifications and toast popups.

## 🛠️ Tech Stack

**Frontend:** Next.js (App Router), React, TailwindCSS, Lucide Icons, React Hot Toast  
**Backend:** Java 21, Spring Boot, Spring Security (JWT), Spring Data JPA  
**Database:** PostgreSQL

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Java 21
- PostgreSQL & Docker (optional, `docker-compose` provided)

### 1. Start the Database
The project includes a `docker-compose.yml` for quick setup.
```bash
docker-compose up -d
```

### 2. Start the Backend (Spring Boot)
```bash
cd backend
./mvnw spring-boot:run
```

### 3. Start the Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3000`.

## 🛡️ Security Note
This project is configured for a local development environment. For production deployment, ensure that all secrets in `application.yml` (such as the JWT secret and database credentials) are migrated to environment variables and **never committed to version control**.

---
*Built for the Leap Finance engineering assessment.*
