// Script to add sample products to database
// Run this after setting up MongoDB connection

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

// Load environment variables
dotenv.config();

// Sample products data
const sampleProducts = [
  {
    title: "Wireless Headphones",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    description: "High-quality wireless headphones with noise cancellation and 20-hour battery life. Perfect for music lovers and professionals.",
    category: "Electronics"
  },
  {
    title: "Running Shoes",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    description: "Comfortable running shoes with excellent cushioning and support. Ideal for daily runs and workouts.",
    category: "Fashion"
  },
  {
    title: "Coffee Maker",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500",
    description: "Programmable coffee maker with 12-cup capacity and auto-brew feature. Start your day right!",
    category: "Home"
  },
  {
    title: "Yoga Mat",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
    description: "Non-slip yoga mat with extra cushioning for comfortable workouts. Eco-friendly material.",
    category: "Sports"
  },
  {
    title: "Smart Watch",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    description: "Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications.",
    category: "Electronics"
  },
  {
    title: "Backpack",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    description: "Durable backpack with multiple compartments and laptop sleeve. Perfect for students and travelers.",
    category: "Fashion"
  },
  {
    title: "Desk Lamp",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    description: "LED desk lamp with adjustable brightness and color temperature. Eye-friendly for long work hours.",
    category: "Home"
  },
  {
    title: "Water Bottle",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours. BPA-free and leak-proof.",
    category: "Sports"
  },
  {
    title: "Bluetooth Speaker",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    description: "Portable Bluetooth speaker with 360-degree sound and 12-hour battery life. Waterproof design.",
    category: "Electronics"
  },
  {
    title: "Sunglasses",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    description: "Stylish polarized sunglasses with UV protection. Perfect for outdoor activities and driving.",
    category: "Fashion"
  },
  {
    title: "Plant Pot Set",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    description: "Set of 3 ceramic plant pots with drainage holes. Add greenery to your home or office.",
    category: "Home"
  },
  {
    title: "Resistance Bands",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500",
    description: "Set of 5 resistance bands with different strength levels. Perfect for home workouts.",
    category: "Sports"
  }
];

// Connect to MongoDB and add products
const addProducts = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products (optional)
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('✅ Added', sampleProducts.length, 'sample products');

    // Close connection
    await mongoose.connection.close();
    console.log('👋 Database connection closed');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

// Run the script
addProducts();
