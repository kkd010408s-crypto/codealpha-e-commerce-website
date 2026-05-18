# 🏗️ Project Architecture

## 📊 System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    REACT FRONTEND                         │  │
│  │                   (Port 3000)                             │  │
│  │                                                            │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │  │
│  │  │  Home    │  │ Product  │  │   Cart   │  │ Checkout │ │  │
│  │  │  Page    │  │ Details  │  │   Page   │  │   Page   │ │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │  │
│  │                                                            │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐               │  │
│  │  │  Login   │  │ Register │  │  Orders  │               │  │
│  │  │  Page    │  │   Page   │  │   Page   │               │  │
│  │  └──────────┘  └──────────┘  └──────────┘               │  │
│  │                                                            │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │         React Router (Navigation)                   │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  │                                                            │  │
│  │  ┌────────────────────────────────────────────────────┐  │  │
│  │  │         Axios (HTTP Client)                         │  │  │
│  │  └────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              │ HTTP Requests                     │
│                              ▼                                   │
└─────────────────────────────────────────────────────────────────┘
                               │
                               │ CORS Enabled
                               │
┌──────────────────────────────▼──────────────────────────────────┐
│                    EXPRESS BACKEND                               │
│                      (Port 5000)                                 │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    API Routes                               │ │
│  │                                                              │ │
│  │  /api/users          /api/products        /api/orders      │ │
│  │  ├─ POST /register   ├─ GET /             ├─ POST /        │ │
│  │  ├─ POST /login      ├─ GET /:id          ├─ GET /         │ │
│  │  └─ GET /profile     └─ POST /            └─ GET /:id      │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                  Middleware Layer                           │ │
│  │                                                              │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │     CORS     │  │     JWT      │  │    Error     │    │ │
│  │  │   Middleware │  │     Auth     │  │   Handler    │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Controllers                              │ │
│  │                                                              │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │     User     │  │   Product    │  │    Order     │    │ │
│  │  │  Controller  │  │  Controller  │  │  Controller  │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              │                                   │
│                              ▼                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                  Mongoose ODM                               │ │
│  │                                                              │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │ │
│  │  │     User     │  │   Product    │  │    Order     │    │ │
│  │  │    Model     │  │    Model     │  │    Model     │    │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘    │ │
│  └────────────────────────────────────────────────────────────┘ │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                               │ MongoDB Driver
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      MONGODB ATLAS                               │
│                     (Cloud Database)                             │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │    users     │  │   products   │  │    orders    │          │
│  │  Collection  │  │  Collection  │  │  Collection  │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagrams

### 1. User Registration Flow

```
┌──────────┐
│  User    │
│  Enters  │
│  Details │
└────┬─────┘
     │
     ▼
┌─────────────────┐
│  Register.jsx   │
│  - Validates    │
│  - Checks match │
└────┬────────────┘
     │ POST /api/users/register
     ▼
┌─────────────────────┐
│  userController.js  │
│  - Check existing   │
│  - Hash password    │
│  - Create user      │
└────┬────────────────┘
     │
     ▼
┌─────────────────┐
│  User Model     │
│  - Save to DB   │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│  MongoDB Atlas  │
│  - Store user   │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│  Generate JWT   │
│  - Return token │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│  Frontend       │
│  - Save token   │
│  - Redirect     │
└─────────────────┘
```

### 2. Product Browsing Flow

```
┌──────────┐
│  User    │
│  Visits  │
│  Home    │
└────┬─────┘
     │
     ▼
┌─────────────────┐
│   Home.jsx      │
│   - useEffect   │
└────┬────────────┘
     │ GET /api/products
     ▼
┌─────────────────────┐
│ productController   │
│ - Fetch all         │
└────┬────────────────┘
     │
     ▼
┌─────────────────┐
│ Product Model   │
│ - Query DB      │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ MongoDB Atlas   │
│ - Return array  │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Frontend        │
│ - Display grid  │
│ - ProductCard   │
└─────────────────┘
```

### 3. Add to Cart Flow

```
┌──────────┐
│  User    │
│  Clicks  │
│  Add     │
└────┬─────┘
     │
     ▼
┌─────────────────────┐
│ ProductDetails.jsx  │
│ - Get cart from     │
│   localStorage      │
└────┬────────────────┘
     │
     ▼
┌─────────────────────┐
│ Check if exists     │
│ - Yes: Update qty   │
│ - No: Add new       │
└────┬────────────────┘
     │
     ▼
┌─────────────────────┐
│ Save to localStorage│
│ - JSON.stringify    │
└────┬────────────────┘
     │
     ▼
┌─────────────────────┐
│ Trigger event       │
│ - cartUpdated       │
└────┬────────────────┘
     │
     ▼
┌─────────────────────┐
│ Navbar.jsx          │
│ - Update count      │
│ - Show badge        │
└─────────────────────┘
```

### 4. Checkout Flow

```
┌──────────┐
│  User    │
│  Submits │
│  Form    │
└────┬─────┘
     │
     ▼
┌─────────────────────┐
│  Checkout.jsx       │
│  - Validate form    │
│  - Get token        │
└────┬────────────────┘
     │ POST /api/orders
     │ Authorization: Bearer <token>
     ▼
┌─────────────────────┐
│  Auth Middleware    │
│  - Verify JWT       │
│  - Extract userId   │
└────┬────────────────┘
     │
     ▼
┌─────────────────────┐
│  orderController    │
│  - Create order     │
│  - Add userId       │
└────┬────────────────┘
     │
     ▼
┌─────────────────┐
│  Order Model    │
│  - Save to DB   │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│  MongoDB Atlas  │
│  - Store order  │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│  Frontend       │
│  - Clear cart   │
│  - Show success │
│  - Redirect     │
└─────────────────┘
```

## 🗂️ File Structure with Responsibilities

```
Project Root
│
├── backend/
│   ├── controllers/          # Business Logic Layer
│   │   ├── userController.js    → Handles user auth logic
│   │   ├── productController.js → Handles product CRUD
│   │   └── orderController.js   → Handles order management
│   │
│   ├── models/              # Data Layer
│   │   ├── User.js             → User schema & validation
│   │   ├── Product.js          → Product schema & validation
│   │   └── Order.js            → Order schema & validation
│   │
│   ├── routes/              # API Endpoints Layer
│   │   ├── userRoutes.js       → /api/users/* routes
│   │   ├── productRoutes.js    → /api/products/* routes
│   │   └── orderRoutes.js      → /api/orders/* routes
│   │
│   ├── middleware/          # Cross-cutting Concerns
│   │   └── auth.js             → JWT verification
│   │
│   ├── server.js            # Application Entry Point
│   ├── addProducts.js       # Utility Script
│   └── .env                 # Environment Variables
│
└── frontend/
    ├── src/
    │   ├── components/      # Reusable UI Components
    │   │   ├── Navbar.jsx      → Navigation & cart count
    │   │   └── ProductCard.jsx → Product display card
    │   │
    │   ├── pages/           # Route Components
    │   │   ├── Home.jsx        → Product listing
    │   │   ├── Login.jsx       → User login
    │   │   ├── Register.jsx    → User registration
    │   │   ├── ProductDetails.jsx → Single product view
    │   │   ├── Cart.jsx        → Shopping cart
    │   │   ├── Checkout.jsx    → Order placement
    │   │   └── Orders.jsx      → Order history
    │   │
    │   ├── App.jsx          # Route Configuration
    │   ├── main.jsx         # Application Entry Point
    │   └── index.css        # Global Styles
    │
    └── .env                 # Environment Variables
```

## 🔐 Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                       │
└─────────────────────────────────────────────────────────────┘

1. REGISTRATION
   User Input → Frontend Validation → Backend API
   → Hash Password (bcryptjs) → Save to MongoDB
   → Generate JWT → Return to Frontend → Store in localStorage

2. LOGIN
   User Credentials → Backend API → Verify Password
   → Generate JWT → Return to Frontend → Store in localStorage

3. PROTECTED ROUTE ACCESS
   Frontend Request → Include JWT in Header
   → Backend Middleware → Verify JWT → Extract userId
   → Continue to Controller → Process Request

4. LOGOUT
   Frontend → Remove JWT from localStorage
   → Update UI State → Redirect to Home
```

## 💾 Data Models

### User Model
```javascript
{
  _id: ObjectId,           // Auto-generated
  name: String,            // User's full name
  email: String,           // Unique email
  password: String,        // Hashed password
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

### Product Model
```javascript
{
  _id: ObjectId,           // Auto-generated
  title: String,           // Product name
  price: Number,           // Product price
  image: String,           // Image URL
  description: String,     // Product description
  category: String,        // Product category
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

### Order Model
```javascript
{
  _id: ObjectId,           // Auto-generated
  userId: ObjectId,        // Reference to User
  products: [{             // Array of products
    productId: ObjectId,   // Reference to Product
    title: String,         // Product name
    price: Number,         // Product price
    quantity: Number,      // Quantity ordered
    image: String          // Product image
  }],
  totalPrice: Number,      // Total order amount
  shippingAddress: {       // Shipping details
    fullName: String,
    address: String,
    city: String,
    postalCode: String,
    phone: String
  },
  status: String,          // Order status
  createdAt: Date,         // Auto-generated
  updatedAt: Date          // Auto-generated
}
```

## 🌐 API Endpoints

### User Routes (`/api/users`)
```
POST   /register    → Create new user
POST   /login       → Authenticate user
GET    /profile     → Get user profile (Protected)
```

### Product Routes (`/api/products`)
```
GET    /            → Get all products
GET    /:id         → Get single product
POST   /            → Create product (for seeding)
```

### Order Routes (`/api/orders`)
```
POST   /            → Create new order (Protected)
GET    /            → Get user orders (Protected)
GET    /:id         → Get single order (Protected)
```

## 🔄 State Management

### Frontend State
```
┌─────────────────────────────────────────┐
│         React Component State           │
│                                          │
│  ┌────────────┐  ┌────────────┐        │
│  │  useState  │  │ useEffect  │        │
│  │            │  │            │        │
│  │ - products │  │ - Fetch    │        │
│  │ - cart     │  │ - Update   │        │
│  │ - user     │  │ - Cleanup  │        │
│  │ - loading  │  │            │        │
│  │ - error    │  │            │        │
│  └────────────┘  └────────────┘        │
└─────────────────────────────────────────┘
         │                    │
         ▼                    ▼
┌─────────────────────────────────────────┐
│          localStorage                    │
│                                          │
│  - token (JWT)                          │
│  - user (User object)                   │
│  - cart (Cart items array)              │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         PRODUCTION                           │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐         ┌──────────────┐         ┌──────────────┐
│   Vercel     │         │    Render    │         │   MongoDB    │
│  (Frontend)  │◄───────►│  (Backend)   │◄───────►│    Atlas     │
│              │  HTTPS  │              │  HTTPS  │  (Database)  │
│  React App   │         │  Express API │         │   Cloud DB   │
└──────────────┘         └──────────────┘         └──────────────┘
      │                         │
      │                         │
      ▼                         ▼
┌──────────────┐         ┌──────────────┐
│   CDN Edge   │         │  SSL/TLS     │
│   Servers    │         │  Encryption  │
└──────────────┘         └──────────────┘
```

## 🔧 Technology Stack Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
│  React + Tailwind CSS + React Router                        │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
│  Express.js + Controllers + Middleware                      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                         │
│  Mongoose ODM + Models                                      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER                            │
│  MongoDB Atlas (Cloud)                                      │
└─────────────────────────────────────────────────────────────┘
```

## 📦 Package Dependencies

### Backend Dependencies
```
express       → Web framework
mongoose      → MongoDB ODM
bcryptjs      → Password hashing
jsonwebtoken  → JWT generation/verification
dotenv        → Environment variables
cors          → Cross-origin requests
nodemon       → Development auto-restart
```

### Frontend Dependencies
```
react         → UI library
react-dom     → React DOM rendering
react-router-dom → Client-side routing
axios         → HTTP client
tailwindcss   → CSS framework
vite          → Build tool
```

---

**This architecture provides:**
- ✅ Clear separation of concerns
- ✅ Scalable structure
- ✅ Easy to understand and maintain
- ✅ Industry-standard patterns
- ✅ Beginner-friendly organization
