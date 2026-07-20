# 🐾 Zooco - Pet Daily Reminders App

Zooco is a mobile-first Progressive Web App (PWA) built for tracking daily pet care routines, habits, and streaks. Users can view scheduled reminders categorized by time slots, mark tasks as completed, track streaks on an interactive calendar, and manage custom reminder entries.

> **📱 Note:** This application is designed with a **mobile-first** approach. For the best experience, open the deployed application on a **mobile device**. If you're using a desktop browser, enable **Responsive Design Mode** (Device Toolbar) in your browser's Developer Tools and select a mobile device (e.g., iPhone or Pixel) before testing.

---

## ✨ Features

- 📱 **Mobile-First PWA**
  - Progressive Web App support with service workers
  - Web App Manifest
  - Responsive mobile-first design

- 📅 **Daily Reminders Overview**
  - Reminders grouped into **Morning**, **Afternoon**, **Evening**, and **Night**
  - Real-time status tracking (**Pending / Completed**)

- ⚡ **Streak Calendar**
  - Weekly completion history
  - Active streak tracking

- ➕ **Form Validation & Custom Pets**
  - Dynamic pet selection
  - Inline pet creation
  - Categories, start dates, repeat frequencies
  - Client-side validation

- ✏️ **Inline Edit & Permanent Delete**
  - Edit reminder details
  - Delete reminders directly from expanded cards

- 🎨 **Micro-Interactions & Animations**
  - Framer Motion powered transitions
  - Smooth mobile slide-up sheets
  - Animated card layout changes

---

# 🛠️ Tech Stack

### Frontend

- React (Vite)
- Tailwind CSS
- Lucide React
- Framer Motion

### State Management

- Zustand

### HTTP Client

- Axios

### PWA

- vite-plugin-pwa
- Workbox

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

---

# 🚀 Local Setup

## Prerequisites

- Node.js (v18 or later)
- npm or yarn

---

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/zooco-reminder-app.git
cd zooco-reminder-app
```

---

## 2. Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

---

## 3. Backend Setup

Navigate to the backend folder:

```bash
cd ../backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend server:

```bash
npm start
```

---

# 🧪 PWA & Production Build Verification

Build the production version:

```bash
cd frontend
npm run build
```

Preview the production build:

```bash
npm run preview
```

Open:

```
http://localhost:4173
```

Then verify the PWA:

1. Open Chrome DevTools (`F12`)
2. Navigate to **Application**
3. Check:
   - Manifest
   - Service Workers
   - Cache Storage

---

# 📄 API Endpoints

| Method | Endpoint             | Description                                  |
| ------ | -------------------- | -------------------------------------------- |
| GET    | `/api/reminders`     | Fetch all reminders                          |
| POST   | `/api/reminders`     | Create a reminder                            |
| PUT    | `/api/reminders/:id` | Update reminder details or toggle completion |
| DELETE | `/api/reminders/:id` | Permanently delete a reminder                |

---

# 📦 Deployment

## Frontend (Vercel)

1. Push your project to GitHub.
2. Import the repository into **Vercel**.
3. Add the environment variable:

```env
VITE_BACKEND_URL=https://your-backend-url.com
```

Deploy the application.

---

## Backend (Render / Railway)

Deploy the Express server and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Ensure the backend is publicly accessible before deploying the frontend.

---

## 📱 Screens Included

- Daily Reminder Dashboard
- Add Reminder Form
- Edit Reminder
- Streak Calendar
- Reminder History
- Mobile Bottom Navigation
