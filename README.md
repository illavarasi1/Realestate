# Real Estate Platform
Frontend:
    Next.js
    Tailwindcss
Backend:
    Express.js
    Node.js
    PostgreSQL 
specification: 
    authentication
    property CRUD
    search/filter/pagination
    similar properties
    inquiry module
    SEO (ISR)
    Swagger API docs.

## 1. Create the database
```sql
    CREATE DATABASE real_estate_db;
```
## 2. Backend
    # edit .env — set DATABASE_URL, JWT_SECRET, JWT_REFRESH_SECRET

Runs schema.sql + indexes.sql

*API*: http://localhost:5000
*Swagger Docs*: http://localhost:5000/api-docs
## 4. Frontend

    cd frontend
    cp .env.example .env.local
    npm install
    npm run dev

*App*: http://localhost:3000

## Default Login

Role :  Admin 
Email: admin@realestate.com  
Password:  Admin@123  


