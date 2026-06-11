# Platform Commons Assessment

## Overview

Platform Commons is an Angular 17 application that demonstrates Authentication, Role-Based Access Control, Admin Product Management, Orders Management, Analytics Dashboard, Shopping Catalogue, Cart Management, and Checkout functionality.

## Features

### Authentication & Authorization

- Login using Admin and User credentials
- Route Guards
- Role-Based Access Control (RBAC)
- Session Persistence
- Logout Functionality

### Admin Dashboard

- Dashboard Overview
- Product Management
- Add Product
- Edit Product
- Delete Product
- Search Products
- Category Filtering
- Sorting
- Pagination
- Orders Management
- Analytics Dashboard

### User Storefront

- Product Catalogue
- Add to Cart
- Remove from Cart
- Cart Persistence using LocalStorage
- Cart Summary
- Checkout Flow

## Technology Stack

- Angular 17
- TypeScript
- RxJS
- Angular Signals
- Standalone Components
- SCSS

## Project Structure

```text
src/
├── app/
│   ├── core/
│   ├── features/
│   │   ├── auth/
│   │   ├── admin/
│   │   └── shop/
│   ├── shared/
│   └── app.routes.ts
```

## Installation

Install dependencies:

```bash
npm install
```

Run the application:

```bash
ng serve
```

Application URL:

```text
http://localhost:4200
```

## Build

```bash
ng build
```

## Demo Credentials

### Admin User

Email:

[admin1@test.com](mailto:admin1@test.com)

Password:

admin123

### Normal User

Email:

[user1@test.com](mailto:user1@test.com)

Password:

user123

## Implemented Features

### Task 1

- Authentication
- Role-Based Access Control
- Guards
- Session Management

### Task 2

- Product CRUD Operations
- Search
- Filtering
- Sorting
- Pagination
- Orders Management
- Analytics Dashboard

### Task 3

- Product Catalogue
- Shopping Cart
- Checkout
- LocalStorage Cart Persistence

## Documentation

Additional project documentation:

- README.md
- PROMPTS.md
- PERFORMANCE.md
