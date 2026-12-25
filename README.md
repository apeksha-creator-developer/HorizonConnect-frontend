<div align="center">

# Horizon Connect

### A Unified Digital Campus Experience

A student-focused campus web platform that brings academic utilities, campus updates, communication, and productivity tools together in one place.

[**View Repository**](https://github.com/apeksha-creator-developer/HorizonConnect-frontend)

</div>

---

## Overview

Horizon Connect is a dedicated digital campus platform designed to make everyday college information and student tools easier to access. It brings commonly used academic and campus features into a single, organized interface rather than spreading them across separate channels.

The project focuses on a clear student dashboard, modular feature pages, and a consistent interface for campus-related activities.

> **Demo data notice:** Screenshots may contain fictional student names, identifiers, marks, attendance values, and other sample information used for demonstration. They are not real student records.

## Application Preview

<div align="center">

### Student Dashboard
Quick access to attendance, pending tasks, and the main campus modules.

<img src="docs/screenshots/dashboard.webp" alt="Horizon Connect student dashboard" width="100%">

### Attendance
An overview of attendance with subject-level details and visual status indicators.

<img src="docs/screenshots/attendance.webp" alt="Horizon Connect attendance interface" width="80%">

### Academic Results
A performance overview with total marks, percentage, CGPA, and subject strengths.

<img src="docs/screenshots/results-overview.webp" alt="Horizon Connect academic results overview" width="80%">

### Semester Result Sheet
A structured subject-wise result display with marks, grades, and performance indicators.

<img src="docs/screenshots/semester-results.webp" alt="Horizon Connect semester result sheet" width="100%">

### Campus Chat
A dedicated chat interface featuring group conversations and student contacts.

<img src="docs/screenshots/chat.webp" alt="Horizon Connect chat interface" width="80%">

### Timetable
A weekly schedule view that organizes class timings, subjects, and breaks.

<img src="docs/screenshots/timetable.webp" alt="Horizon Connect timetable interface" width="80%">

</div>

## Features

| Module | Purpose |
|---|---|
| **Dashboard** | Central entry point to key student tools and campus modules |
| **Attendance** | View overall and subject-wise attendance information |
| **To-Do List** | Organize tasks and track pending activities |
| **Resources** | Dedicated area for academic learning materials |
| **Events** | Browse campus events and activities |
| **Announcements** | View college notices and important updates |
| **Timetable** | Access weekly academic schedules |
| **Results** | Review marks, grades, and academic performance |
| **Chat** | Interface for student contacts and group conversations |

## Product Goals

- **Centralized access:** Bring frequently used campus and academic tools into one application.
- **A more organized student experience:** Make schedules, tasks, resources, and updates easier to navigate.
- **Consistent user experience:** Use a unified visual system and modular feature pages.
- **Campus-focused communication:** Provide a dedicated space for student interaction and college updates.

## Technology Stack

| Technology | Role |
|---|---|
| React | Component-based frontend |
| JavaScript (ES6+) | UI behavior and application logic |
| HTML5 | Page structure |
| CSS3 | Layout and styling |
| Vite | Local development server and build tooling |
| Git & GitHub | Version control and source hosting |

## Frontend Structure

```text
HorizonConnect-frontend/
├── public/
│   ├── privacy.html
│   └── terms.html
├── src/
│   ├── assets/
│   ├── pages/
│   │   ├── Announcements.jsx
│   │   ├── Attendance.jsx
│   │   ├── Chat.jsx
│   │   ├── EventCard.jsx
│   │   ├── EventsPage.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── PosterModal.jsx
│   │   ├── RegisterForm.jsx
│   │   ├── Resources.jsx
│   │   ├── Results.jsx
│   │   ├── Settings.jsx
│   │   ├── Timetable.jsx
│   │   └── Todo.jsx
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── package-lock.json
```

## Run Locally

### Requirements
- Node.js
- npm
- Git

### Setup

```bash
git clone https://github.com/apeksha-creator-developer/HorizonConnect-frontend.git
cd HorizonConnect-frontend
npm install
npm run dev
```

Vite will print a local development address in the terminal. Open that address in your browser.

## Project Status

The repository currently contains the React frontend and its feature interfaces. Backend integration, persistent data storage, and production-grade authentication/security should be considered future work unless implemented separately.

## Future Enhancements

- Backend and database integration for persistent campus data
- Secure authentication and role-based access
- Student, faculty, and administrator workflows
- Real-time messaging and notifications
- Data privacy and security improvements

## Project Information

- **Project:** Horizon Connect
- **Type:** Campus web application / student productivity platform
- **Frontend:** React, JavaScript, CSS, Vite
- **Developer:** Apeksha
- **Institution:** New Horizon College of Engineering, Bengaluru
- **Program:** B.Tech, Computer Science and Engineering

---

<div align="center">

**Horizon Connect — Bringing the campus experience into one connected digital space.**

</div>
