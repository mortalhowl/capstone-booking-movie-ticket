# 🎬 Movie Ticket Booking Application

A modern, responsive, full-featured Movie Ticket Booking web application built with **React**, **Redux Toolkit**, **Tailwind CSS**, and **Vite**. This application provides an immersive experience for users to browse movies, watch trailers, view showtimes by cinema, select seats in real-time, and manage bookings. It also includes a comprehensive Admin Dashboard for managing movies, showtimes, and user accounts.

---

## 🔗 Links

- **Live Demo**: [Insert Live Demo Link Here](https://youtu.be/3pHcasZS_D8)
- **Deployment Link**: [Insert Deployment Link Here](https://capstone-booking-movie-ticket.vercel.app/)

---

## ✨ Features

### 👤 User Features

- **Hero & Movie Catalog**: Dynamic banner carousel, currently showing & upcoming movies, movie search, and filtering.
- **Movie Trailers**: Fullscreen responsive video modal for playing movie trailers.
- **Detailed Movie Information**: Synopsis, ratings, release date, duration, and available showtimes categorized by cinema networks.
- **Interactive Ticket Booking**: Interactive seat map with real-time seat status (available, selected, reserved, VIP), ticket pricing calculation, and checkout.
- **User Authentication**: Secure Login & Registration with state persistence.
- **User Profile & History**: Manage personal profile information and view ticket booking history.

### 🛡️ Admin Dashboard

- **Movie Management**: Create, update, search, and delete movie listings.
- **Showtime Management**: Create and schedule movie showtimes across cinema complexes and rooms.
- **User Management**: View user list, update user details, and manage roles (User / Admin).

---

## 🛠️ Tech Stack

- **Core**: React 19, JavaScript (ES6+)
- **Build Tool**: Vite
- **State Management**: Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Routing**: React Router DOM (v7)
- **Styling & UI**: Tailwind CSS (v4), Framer Motion, Lucide React (Icons)
- **HTTP Client**: Axios
- **Notifications & Utilities**: React Toastify, Day.js

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) and **npm** installed on your system.

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/mortalhowl/capstone-booking-movie-ticket.git
   cd capstone-booking-movie-ticket
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root directory (or use `.env`):

   ```env
   VITE_API_BASE_URL=https://movienew.cybersoft.edu.vn/api
   VITE_CYBERSOFT_TOKEN=your_token_here
   VITE_MA_NHOM=your_group_code_here [You can use: GP01]
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 📁 Project Structure

```text
src/
├── assets/          # Static assets (images, icons)
├── components/      # Reusable UI components (Navbar, Footer, Modals, Loading Skeletons)
├── features/        # Feature-based modules (admin, auth, banner, booking, cinema, movie)
├── layouts/         # Layout components (MainLayout, AdminLayout)
├── pages/           # Page routes (HomePage, MovieDetailPage, TicketRoomPage, Admin pages)
├── routes/          # Application routing configuration & protected routes
├── services/        # API service configurations & Axios client
├── stores/          # Redux store & slices
└── utils/           # Utility functions & formatters
```

---

## 📄 License

This project is open-source and created as a Capstone Project.
