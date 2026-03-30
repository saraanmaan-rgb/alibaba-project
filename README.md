# Alibaba Clone E-commerce Application

This is a complete full-stack e-commerce project built to resemble Alibaba with an interactive storefront, a shopping cart, and a functional admin dashboard.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Zustand (State Management), Axios, Lucide React (Icons).
- **Backend**: Node.js, Express, JSON Web Tokens (JWT), Bcrypt.
- **Database**: SQLite3.

## Features Included
1. Modern, responsive product listing grid.
2. Dynamic category filtering and search by product name.
3. Functional shopping cart (add, update quantity, remove, calculate total).
4. Secure admin panel with Authentication (JWT).
5. Full CRUD operations in Admin Dashboard (Add, Edit, Delete products).
6. Local storage persistence for Shopping Cart.
7. Support for image URLs using `picsum.photos` for placeholders.

---

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the backend server (it will automatically create the SQLite database `ecommerce.db` and seed it with initial data, including the admin user and sample products):
   ```bash
   npm start
   ```
4. The server should be running on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a *new* terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not done yet):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the shown URL (typically `http://localhost:5173`) in your browser to view the application.

### 3. Admin Access
To access the admin panel and manage your products:
- Go to `http://localhost:5173/admin/login` (or click "Login" in the top right navbar).
- **Username:** `admin`
- **Password:** `admin123`

## Screenshots / Notes
- This uses mock placeholder images for the mock products.
- Feel free to modify the `products` table via the `Admin Dashboard` or replace the placeholder strings when inserting a new product with URLs for your actual sample images.
