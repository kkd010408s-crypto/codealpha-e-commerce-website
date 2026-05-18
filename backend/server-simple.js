// Simple Express server without MongoDB - for quick testing
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage (temporary - resets on server restart)
let users = [];
let products = [
  {
    _id: '1',
    title: 'Wireless Headphones',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    description: 'High-quality wireless headphones with noise cancellation and 20-hour battery life.',
    category: 'Electronics'
  },
  {
    _id: '2',
    title: 'Running Shoes',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    description: 'Comfortable running shoes with excellent cushioning and support.',
    category: 'Fashion'
  },
  {
    _id: '3',
    title: 'Coffee Maker',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    description: 'Programmable coffee maker with 12-cup capacity and auto-brew feature.',
    category: 'Home'
  },
  {
    _id: '4',
    title: 'Yoga Mat',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    description: 'Non-slip yoga mat with extra cushioning for comfortable workouts.',
    category: 'Sports'
  },
  {
    _id: '5',
    title: 'Smart Watch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    description: 'Feature-rich smartwatch with fitness tracking and notifications.',
    category: 'Electronics'
  },
  {
    _id: '6',
    title: 'Backpack',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    description: 'Durable backpack with multiple compartments and laptop sleeve.',
    category: 'Fashion'
  },
  {
    _id: '7',
    title: 'Desk Lamp',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    category: 'Home'
  },
  {
    _id: '8',
    title: 'Water Bottle',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours.',
    category: 'Sports'
  }
];
let orders = [];
let orderIdCounter = 1;

const JWT_SECRET = 'ecommerce_secret_key_for_testing';

// Auth middleware
const authMiddleware = (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Routes

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to E-Commerce API (Simple Mode - No MongoDB)' });
});

// User routes
app.post('/api/users/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      _id: String(users.length + 1),
      name,
      email,
      password: hashedPassword
    };
    
    users.push(user);
    
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    
    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' });
    
    res.json({
      message: 'Login successful',
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Product routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// Order routes
app.post('/api/orders', authMiddleware, (req, res) => {
  try {
    const { products, totalPrice, shippingAddress } = req.body;
    
    const order = {
      _id: String(orderIdCounter++),
      userId: req.userId,
      products,
      totalPrice,
      shippingAddress,
      status: 'Pending',
      createdAt: new Date()
    };
    
    orders.push(order);
    
    res.status(201).json({
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.get('/api/orders', authMiddleware, (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.userId);
  res.json(userOrders);
});

app.get('/api/orders/:id', authMiddleware, (req, res) => {
  const order = orders.find(o => o._id === req.params.id);
  
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  
  if (order.userId !== req.userId) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  
  res.json(order);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log('🚀 Server running on port', PORT);
  console.log('✅ Running in SIMPLE MODE (no MongoDB needed)');
  console.log('📦 Sample products loaded');
  console.log('🌐 Open http://localhost:3000 in your browser');
});
