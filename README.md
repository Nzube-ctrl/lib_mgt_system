# 📚 Library Management System API

A role-based access control (RBAC) **Library Management System** built with **NestJS**.  
It provides authentication with **JWT**, CRUD operations for books and authors, borrowing/returning books for members, and borrow history tracking.

---

## 🚀 Features

- **Authentication**
  - User registration and login
  - JWT-based authentication with token expiration
- **RBAC (Role-Based Access Control)**
  - **Admin** → Full access (manage users, books, authors, borrow records)
  - **Librarian** → Manage books, authors, and view borrow records
  - **Member** → Borrow and return books, view personal borrow history
- **Books Management**
  - Create, update, delete (Admin/Librarian)
  - View books (Public)
- **Authors Management**
  - Create, update, delete (Admin/Librarian)
  - View authors (Public)
- **Borrow Records**
  - Borrow/return books (Members)
  - Borrow history (Members)
  - View borrow records (Admin/Librarian)

---

## ⚙️ Tech Stack

- [NestJS](https://nestjs.com/) — Node.js framework
- [PostgreSQL](https://www.postgresql.org/) — Database
- [TypeORM / Sequelize] — ORM for DB operations
- [JWT](https://jwt.io/) — Authentication & Authorization

---

## 📂 Project Structure (Relevant Parts)

