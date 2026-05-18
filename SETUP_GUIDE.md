# 🚀 Quick Setup Guide

## Step-by-Step Instructions for Running the Project

### 1️⃣ Install Node.js
- Download from: https://nodejs.org/
- Install LTS version (recommended)
- Verify installation: Open terminal and run `node --version`

### 2️⃣ Setup MongoDB Atlas (Free Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and create account
3. Create a FREE cluster (M0 Sandbox)
4. Click "Database Access" → Add New Database User
   - Username: `admin`
   - Password: Create a strong password (save it!)
5. Click "Network Access" → Add IP Address
   - Click "Allow Access from Anywhere" (for development)
6. Click "Database" → "Connect" → "Connect your application"
7. Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Replace `<password>` with your actual password

### 3️⃣ Backend Setup

```bash
# Open terminal in project folder
cd backend

# Install packages
npm install

# Create .env file
# On Windows:
copy .env.example .env

# On Mac/Linux:
cp .env.example .env
```

**Edit backend/.env file:**
```env
MONGO_URI=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_key_12345
PORT=5000
```

**Start backend:**
```bash
npm run dev
```

✅ You should see: "✅ MongoDB Connected Successfully" and "🚀 Server running on port 5000"

### 4️⃣ Frontend Setup

**Open a NEW terminal window** (keep backend running):

```bash
# Navigate to frontend
cd frontend

# Install packages
npm install

# Create .env file
# On Windows:
copy .env.example .env

# On Mac/Linux:
cp .env.example .env
```

**Edit frontend/.env file:**
```env
VITE_API_URL=http://localhost:5000
```

**Start frontend:**
```bash
npm run dev
```

✅ You should see: "Local: http://localhost:3000"

### 5️⃣ Open Application

Open your browser and go to: **http://localhost:3000**

### 6️⃣ Add Sample Products

Use Postman, Thunder Client, or any API testing tool:

**POST** `http://localhost:5000/api/products`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "title": "Wireless Headphones",
  "price": 49.99,
  "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  "description": "High-quality wireless headphones with noise cancellation.",
  "category": "Electronics"
}
```

Add 5-6 products with different data!

### 7️⃣ Test the Application

1. **Register** a new account
2. **Login** with your credentials
3. **Browse** products on home page
4. **Click** on a product to view details
5. **Add to Cart**
6. **View Cart** and update quantities
7. **Checkout** and place order
8. **View Orders** page to see your order

## 🐛 Common Issues

### Backend won't start
- ❌ Check if MongoDB URI is correct
- ❌ Check if .env file exists in backend folder
- ❌ Run `npm install` again

### Frontend won't start
- ❌ Check if backend is running first
- ❌ Check if .env file exists in frontend folder
- ❌ Run `npm install` again

### Can't connect to database
- ❌ Check MongoDB Atlas IP whitelist (allow 0.0.0.0/0)
- ❌ Check username and password in connection string
- ❌ Check if cluster is active

### Products not showing
- ❌ Add products using Postman/Thunder Client
- ❌ Check backend console for errors
- ❌ Check browser console (F12) for errors

## 📱 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can register new user
- [ ] Can login
- [ ] Products display on home page
- [ ] Can view product details
- [ ] Can add to cart
- [ ] Cart count updates in navbar
- [ ] Can update cart quantities
- [ ] Can remove items from cart
- [ ] Can checkout (must be logged in)
- [ ] Can view orders page
- [ ] Responsive on mobile (test with browser dev tools)

## 🎓 For Interview/Demo

### Key Points to Mention:
1. **Full-stack MERN application** with separate frontend and backend
2. **JWT authentication** for secure user login
3. **RESTful API** design with proper routes
4. **React hooks** (useState, useEffect) for state management
5. **localStorage** for cart persistence
6. **Responsive design** with Tailwind CSS
7. **MongoDB** for data storage
8. **Password hashing** with bcryptjs for security

### Features to Demonstrate:
1. User registration and login flow
2. Product browsing and filtering
3. Add to cart functionality
4. Cart management (update/remove)
5. Checkout process
6. Order history

### Code to Explain:
1. **Backend**: Show Express routes, controllers, and models
2. **Frontend**: Show React components and API integration
3. **Authentication**: Explain JWT token flow
4. **Database**: Show MongoDB schemas

## 📚 Learning Resources

- React: https://react.dev/
- Express: https://expressjs.com/
- MongoDB: https://www.mongodb.com/docs/
- Tailwind CSS: https://tailwindcss.com/docs

## 🎉 Congratulations!

You now have a fully functional e-commerce website! This project demonstrates:
- Full-stack development skills
- API integration
- Database management
- Authentication implementation
- Modern UI/UX design

Perfect for internship interviews and portfolio! 🚀
