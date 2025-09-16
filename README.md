# Expense Tracker

A full-stack Expense Tracker application built with Node.js, Express, MongoDB, and a modern HTML/CSS/JavaScript frontend.

## Features
- Add, edit, delete, and filter expenses
- Category-wise and total expense calculation
- RESTful API with Express and Mongoose
- Responsive, clean UI

## Folder Structure
```
backend/
  models/Expense.js
  routes/expenseRoutes.js
  server.js
  .env
frontend/
  index.html
  style.css
  app.js
```

## Getting Started

### Prerequisites
- Node.js & npm
- MongoDB (local or Atlas)

### Backend Setup
1. Go to the `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Configure MongoDB connection in `.env`:
   ```env
   MONGO_URI=mongodb://localhost:27017/expense_tracker
   PORT=5000
   ```
4. Start MongoDB server locally.
5. Run the backend server:
   ```sh
   node server.js
   ```

### Frontend Setup
1. Go to the `frontend` folder.
2. Open `index.html` in your browser.

## API Endpoints
- `POST /api/expenses` — Add a new expense
- `GET /api/expenses` — Fetch all expenses (optional: `?category=Food`)
- `GET /api/expenses/:id` — Fetch a single expense by ID
- `PUT /api/expenses/:id` — Update an expense
- `DELETE /api/expenses/:id` — Delete an expense

## Customization
- Update categories in the Expense model and frontend as needed.
- Style the UI via `frontend/style.css`.

## License
MIT

---
Made with ❤️ by SUMANTHD637
