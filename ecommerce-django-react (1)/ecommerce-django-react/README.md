# 🛒 E-Commerce Full Stack App

A production-ready e-commerce platform built with **Django REST Framework** + **React.js**.

![Python](https://img.shields.io/badge/Python-3.11-blue) ![Django](https://img.shields.io/badge/Django-4.2-green) ![React](https://img.shields.io/badge/React-18-61dafb) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features
- JWT Authentication (register / login / token refresh)
- Product listing, search & category filter
- Add to cart, update quantity, remove items
- Checkout & order placement with payment simulation
- Order history with status tracking
- Admin panel for full product management
- CORS-enabled REST API

## 🚀 Tech Stack
| Layer | Technology |
|-------|-----------|
| Backend | Django 4.2, Django REST Framework |
| Auth | SimpleJWT |
| Frontend | React 18, React Router v6, Axios |
| Database | SQLite (dev) / MySQL (prod) |
| State | Context API |
| Styling | CSS Modules |

## ⚡ Quick Start

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env          # fill in your values
python manage.py migrate
python manage.py createsuperuser
python manage.py loaddata products/fixtures/sample_products.json
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

Visit `http://localhost:3000` · Admin panel at `http://localhost:8000/admin`

## 📁 Project Structure
```
ecommerce-django-react/
├── backend/
│   ├── ecommerce/        # Django project settings
│   ├── users/            # Auth app (register, login, profile)
│   ├── products/         # Product catalog
│   ├── cart/             # Cart management
│   ├── orders/           # Order processing
│   ├── requirements.txt
│   └── manage.py
└── frontend/
    └── src/
        ├── components/   # Navbar, ProductCard, CartItem...
        ├── pages/        # Login, Register, Products, Cart, Orders
        ├── api/          # Axios instances & API calls
        ├── context/      # AuthContext, CartContext
        └── App.jsx
```

## 🔐 API Endpoints
```
POST   /api/auth/register/
POST   /api/auth/login/
POST   /api/auth/token/refresh/
GET    /api/auth/profile/

GET    /api/products/
GET    /api/products/:id/
GET    /api/products/?search=&category=

GET    /api/cart/
POST   /api/cart/add/
PUT    /api/cart/update/:id/
DELETE /api/cart/remove/:id/

POST   /api/orders/checkout/
GET    /api/orders/
GET    /api/orders/:id/
```

## 🌍 Environment Variables

**Backend `.env`**
```
SECRET_KEY=your-secret-key
DEBUG=True
DATABASE_URL=sqlite:///db.sqlite3
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

**Frontend `.env`**
```
REACT_APP_API_URL=http://localhost:8000/api
```

## 📜 License
MIT — free to use, modify, and distribute.
