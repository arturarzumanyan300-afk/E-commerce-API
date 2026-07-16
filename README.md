# E-commerce API

A full-featured backend API for an e-commerce platform built with Node.js, TypeScript, Prisma, PostgreSQL, JWT authentication, Redis and BullMQ.

The project demonstrates modern backend architecture with authentication, database relations, background jobs, validation and automated testing.

---

## 🚀 Tech Stack

### Backend

* Node.js
* Express.js
* TypeScript

### Database

* PostgreSQL
* Prisma ORM

### Authentication & Security

* JWT Access Token
* JWT Refresh Token
* bcrypt password hashing
* Role-based authorization

### Validation

* Zod

### Queue System

* Redis
* BullMQ
* Worker processes

### Testing

* Jest
* Supertest

---

## ✨ Features

### Authentication

* User registration
* User login
* JWT access tokens
* Refresh token rotation
* Logout
* Password hashing with bcrypt

---

### Categories

* Create category
* Get categories

---

### Products

* Create products
* Get products
* Product-category relations

---

### Cart

Users can:

* Add products to cart
* Get current cart
* Update product quantity
* Remove products from cart

---

### Orders

Complete checkout flow:

* Create order from cart
* Calculate total price
* Create order items
* Clear cart after purchase
* Get user orders

---

### Background Jobs

Implemented with BullMQ:

* Redis queue system
* Worker processes
* Background tasks after user registration

---

### Testing

Covered with Jest and Supertest:

* Authentication tests
* Category tests
* Product tests

---

# 📁 Project Structure

```
src/

├── modules/
│   ├── auth/
│   ├── categories/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   ├── app.ts
│   └── server.ts
│
├── queues/
│   ├── queue.ts
│   ├── worker.ts
│   └── jobs/
│
├── middleware/
├── config/
├── utils/
├── types/
│
├── prisma/
│   └── schema.prisma
│
└── tests/
```

---

# ⚙️ Installation

Clone repository:

```bash
git clone https://github.com/your_username/ecommerce-api.git
```

Install dependencies:

```bash
npm install
```

---

# 🔐 Environment Variables

Create `.env` file:

```env
DATABASE_URL=
JWT_SECRET=
JWT_REFRESH_SECRET=

REDIS_HOST=
REDIS_PORT=
```

---

# 🗄 Database Setup

Generate Prisma client:

```bash
npx prisma generate
```

Run migrations:

```bash
npx prisma migrate dev
```

---

# ▶️ Running the Project

Development:

```bash
npm run dev
```

Start BullMQ worker:

```bash
npm run worker
```

---

# 🧪 Running Tests

Run tests:

```bash
npm test
```

---

# 🔄 API Flow

```
User
 |
Authentication
 |
Product
 |
Cart
 |
Order
 |
Background Jobs
```

---

# 📌 Future Improvements

* Payment integration
* Product images upload
* Pagination
* Search and filters
* Admin dashboard
* Docker deployment
* CI/CD pipeline

---

# 👨‍💻 Author

Artur Arzumanyan

Backend Developer

GitHub:
github.com/arturarzumanyan300
