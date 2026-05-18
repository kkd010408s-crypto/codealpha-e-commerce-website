# 🛒 ShopEasy - MERN E-Commerce Store

A beginner-friendly full-stack e-commerce website built with MERN stack for internship/college project.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Adding Sample Products](#adding-sample-products)
- [Deployment](#deployment)
- [Screenshots](#screenshots)

## ✨ Features

### User Features
- ✅ User Registration & Login with JWT Authentication
- ✅ Browse Products with Clean UI
- ✅ View Product Details
- ✅ Add to Cart (localStorage based)
- ✅ Update Cart Quantities
- ✅ Checkout with Shipping Form
- ✅ View Order History
- ✅ Responsive Design (Mobile & Desktop)

### Technical Features
- ✅ RESTful API
- ✅ JWT Token Authentication
- ✅ Password Hashing with bcryptjs
- ✅ MongoDB Database
- ✅ React Router for Navigation
- ✅ Axios for API Calls
- ✅ Tailwind CSS Styling

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI Library
- **Vite** - Build Tool
- **React Router DOM** - Routing
- **Axios** - HTTP Client
- **Tailwind CSS** - Styling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password Hashing
- **CORS** - Cross-Origin Resource Sharing

## 📁 Project Structure

```
ecommerce-mern/
├── backend/
│   ├── controllers/
│   │   ├── userController.js      # User registration & login
│   │   ├── productController.js   # Product CRUD operations
│   │   └── orderController.js     # Order management
│   ├── models/
│   │   ├── User.js                # User schema
│   │   ├── Product.js             # Product schema
│   │   └── Order.js               # Order schema
│   ├── routes/
│   │   ├── userRoutes.js          # User routes
│   │   ├── productRoutes.js       # Product routes
│   │   └── orderRoutes.js         # Order routes
│   ├── middleware/
│   │   └── auth.js                # JWT authentication middleware
│   ├── .env.example               # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js                  # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Navigation bar with cart count
│   │   │   └── ProductCard.jsx    # Product card component
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Product listing page
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Register.jsx       # Registration page
│   │   │   ├── ProductDetails.jsx # Single product page
│   │   │   ├── Cart.jsx           # Shopping cart page
│   │   │   ├── Checkout.jsx       # Checkout form
│   │   │   └── Orders.jsx         # Order history
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global styles
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (free tier)
- Git

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd "codealpha e commerce website"
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Edit `.env` file with your credentials:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_12345
PORT=5000
```

**Get MongoDB URI:**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Click "Connect" → "Connect your application"
4. Copy connection string
5. Replace `<password>` with your database password

```bash
# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a **new terminal** window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Edit `.env` file:**
```env
VITE_API_URL=http://localhost:5000
```

```bash
# Start frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

### 4. Access Application

Open browser and go to: `http://localhost:3000`

## 📦 Adding Sample Products

You can add products using API testing tools like Postman or Thunder Client:

**POST** `http://localhost:5000/api/products`

**Sample Product Data:**

```json
{
  "title": "Wireless Headphones",
  "price": 49.99,
  "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  "description": "High-quality wireless headphones with noise cancellation and 20-hour battery life.",
  "category": "Electronics"
}
```

```json
{
  "title": "Running Shoes",
  "price": 79.99,
  "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  "description": "Comfortable running shoes with excellent cushioning and support.",
  "category": "Fashion"
}
```

```json
{
  "title": "Coffee Maker",
  "price": 89.99,
  "image": "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
  "description": "Programmable coffee maker with 12-cup capacity and auto-brew feature.",
  "category": "Home"
}
```

```json
{
  "title": "Yoga Mat",
  "price": 29.99,
  "image": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
  "description": "Non-slip yoga mat with extra cushioning for comfortable workouts.",
  "category": "Sports"
}
```

```json
{
  "title": "Smart Watch",
  "price": 199.99,
  "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  "description": "Feature-rich smartwatch with fitness tracking and notifications.",
  "category": "Electronics"
}
```

```json
{
  "title": "Backpack",
  "price": 39.99,
  "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
  "description": "Durable backpack with multiple compartments and laptop sleeve.",
  "category": "Fashion"
}
```

## 🌐 Deployment

### Deploy Backend on Render

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

2. **Deploy on Render**
   - Go to [Render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `ecommerce-backend`
     - **Root Directory**: `backend`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
   - Add Environment Variables:
     - `MONGO_URI`: Your MongoDB connection string
     - `JWT_SECRET`: Your secret key
     - `PORT`: 5000
   - Click "Create Web Service"

3. **Copy your backend URL** (e.g., `https://ecommerce-backend.onrender.com`)

### Deploy Frontend on Vercel

1. **Update Frontend .env**
   - Change `VITE_API_URL` to your Render backend URL

2. **Deploy on Vercel**
   - Go to [Vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend`
   - Add Environment Variable:
     - `VITE_API_URL`: Your Render backend URL
   - Click "Deploy"

3. **Your app is live!** 🎉

## 📸 Screenshots

### Home Page
- Product grid with cards
- Responsive design
- Clean navigation

### Product Details
- Large product image
- Quantity selector
- Add to cart button

### Shopping Cart
- Cart items with quantities
- Update/remove items
- Order summary

### Checkout
- Shipping form
- Order summary
- Place order button

### Orders Page
- Order history
- Order details
- Shipping information

## 🔑 Key Learning Points

This project demonstrates:
- ✅ Full-stack development with MERN
- ✅ RESTful API design
- ✅ JWT authentication
- ✅ React hooks (useState, useEffect)
- ✅ React Router navigation
- ✅ Axios API integration
- ✅ localStorage for cart management
- ✅ Responsive design with Tailwind
- ✅ MongoDB database operations
- ✅ Express middleware
- ✅ Environment variables
- ✅ Git version control
- ✅ Deployment to cloud platforms

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB connection string
- Ensure all environment variables are set
- Run `npm install` again

### Frontend can't connect to backend
- Check `VITE_API_URL` in frontend `.env`
- Ensure backend is running
- Check for CORS errors in console

### Products not showing
- Add sample products using Postman
- Check MongoDB connection
- Check browser console for errors

## 📝 Future Enhancements

- Add product search functionality
- Add product categories filter
- Add user profile page
- Add product reviews
- Add payment gateway integration
- Add admin dashboard
- Add product image upload
- Add wishlist feature

## 👨‍💻 Author

**Your Name**
- Created as an internship/college project
- MERN Stack Developer

## 📄 License

This project is open source and available for educational purposes.

---

**Note**: This is a beginner-friendly project designed for learning purposes. It demonstrates core concepts of full-stack development without overengineering.
