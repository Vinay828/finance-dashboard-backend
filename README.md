# Finance Dashboard Backend

## Overview
This project is a backend system for managing financial records with role-based access control and dashboard analytics.

The system allows different users to interact with financial data based on their roles. It focuses on clean API design, proper data handling, and structured backend logic.

---

## Features

### User and Role Management
- User registration and login using JWT authentication
- Role-based access control (Admin, Analyst, Viewer)
- Ability to manage users
- Support for active and inactive users

### Financial Records
- Create, read, update, and delete financial records
- Each record includes amount, type, category, date, and notes
- Filtering by type, category, and date range
- Search functionality on category
- Pagination for record listing
- Soft delete (records are not permanently removed)

### Dashboard APIs
- Total income calculation
- Total expense calculation
- Net balance
- Category-wise aggregation
- Recent activity (latest records)
- Monthly trends

### Access Control
- Admin: Full access (users and records)
- Analyst: View records and dashboard
- Viewer: View records only

### Security
- JWT-based authentication
- Role-based authorization middleware
- Rate limiting to prevent excessive requests

---

## Tech Stack
- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Tokens (JWT)

---

## Setup Instructions

1. Clone the repository

2. Install dependencies

3. Create a .env file in the root directory and add

4. Start the server


---

## API Endpoints

Authentication
- POST /api/auth/register
- POST /api/auth/login

Users (Admin only)
- GET /api/users
- PATCH /api/users/:id
- DELETE /api/users/:id

Records
- POST /api/records (Admin only)
- GET /api/records (All roles)
- PUT /api/records/:id (Admin only)
- DELETE /api/records/:id (Soft delete)

Dashboard
- GET /api/dashboard (Admin and Analyst)

---

## Query Examples

Pagination
GET /api/records?page=1&limit=5

Search
GET /api/records?search=food

Filtering
GET /api/records?type=income  
GET /api/records?category=salary  
GET /api/records?startDate=2026-01-01&endDate=2026-03-01  

---

## Assumptions
- Only admin users can create, update, or delete records
- Authentication is handled using JWT tokens
- Soft delete is used instead of permanent deletion
- Dates are stored and processed in standard format

---

## Future Improvements
- Add pagination metadata (total pages and count)
- Improve search with multiple fields
- Add API documentation using Swagger
- Add unit and integration tests

---

## Author
Achyut Kulkarni