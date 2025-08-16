# TODO Application (Improved)

A clean, secure, and responsive TODO app built with **Express**, **EJS**, and **MongoDB**.

## Features
- Server‑rendered UI with progressive enhancement
- Input validation and simple rate limiting
- Secure headers via Helmet, CORS, and centralized error handling
- Organized code (routes, db helper, static assets)
- `.env.example` for configuration
- Mobile‑friendly, dark UI

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   - Copy `.env.example` to `.env` and set your values:
     ```env
     MONGODB_URI=your_mongodb_uri
     PORT=3000
     DB_NAME=todo_app
     COLLECTION_NAME=todos
     ```

3. **Run**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

## Routes
- `GET /` — list todos
- `POST /todos` — create todo
- `POST /todos/:id/toggle` — toggle completion
- `POST /todos/:id/delete` — delete a todo
- `GET /health` — health check

## Notes
- Uses Node 18+ and the official MongoDB driver.
- Add ESLint/Prettier if you want strict linting; hook into `"lint"` script.
