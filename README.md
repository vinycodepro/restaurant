# TasteHub

A modern full-stack restaurant ordering platform built with React on the frontend and Express on the backend. The project is structured as a production-oriented starter for a restaurant brand with menu browsing, featured dishes, and a scalable API foundation.

## Overview

TasteHub is designed to provide a clean restaurant experience for customers to browse featured dishes, explore the menu, and interact with a backend that serves menu data and health-check endpoints. The project combines a React + Vite client with an Express server, making it suitable for rapid prototyping and further extension into a complete food ordering system.

## Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- Storybook
- Vitest

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication support
- bcryptjs for password hashing
- CORS and dotenv

## Current Features

- Responsive restaurant landing page
- Featured dishes section with product cards
- Menu API endpoint returning sample food items
- Health check endpoint for server validation
- Modular folder structure for future expansion
- Environment-based configuration support

## Project Structure

```text
restaurant/
├── README.md
├── test-preview.html
├── client/
│   ├── .storybook/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
└── .gitignore
```

## Frontend Highlights

The client application is built in `client/src` and includes:

- A landing page for a restaurant brand (`Home.jsx`)
- Routing setup in `App.jsx`
- API consumption using Axios to fetch featured menu items
- Tailwind-inspired utility classes used for layout and styling

## Backend Highlights

The server in `server/server.js` currently provides:

- `GET /` — welcome and API status response
- `GET /api/menu` — returns a sample menu dataset
- `GET /api/health` — server health verification

The backend is designed to be extended with:

- authentication routes
- menu management routes
- orders and checkout logic
- MongoDB models for products and users

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB running locally or a connection string configured in `.env`

### 1. Install backend dependencies

```bash
cd server
npm install
```

### 2. Start the backend

```bash
npm run dev
```

The server runs by default on:

```text
http://localhost:5000
```

### 3. Install frontend dependencies

```bash
cd ../client
npm install
```

### 4. Start the frontend

```bash
npm run dev
```

The app runs on:

```text
http://localhost:5173
```

## Environment Configuration

The backend includes a sample `.env` file with the following defaults:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant
JWT_SECRET=your-super-secret-jwt-key-here
CLIENT_URL=http://localhost:3000
```

## API Reference

### Menu endpoint

```http
GET /api/menu
```

Returns a list of sample food items with fields such as:

- `_id`
- `name`
- `description`
- `price`
- `category`
- `image`
- `available`
- `popularity`

### Health endpoint

```http
GET /api/health
```

Returns:

```json
{ "status": "OK", "server": "running" }
```

## Notes

This repository is a strong foundation for a restaurant ordering application. It currently includes a working frontend landing page and a backend menu API, and it is ready for expansion into a complete ordering experience with authentication, carts, checkout, and persistent data storage.

## Recommended Next Steps

- Implement real menu CRUD operations with MongoDB
- Add user authentication and admin dashboard
- Create cart and checkout pages
- Add order tracking and delivery status
- Integrate payment services
- Add image and category management

## Status

The project is currently in an active development/starter phase with a working frontend and API foundation.
