import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple test route
app.get('/', (req, res) => {
  res.json({ 
    message: '🍕 Restaurant API is working!',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

// Sample menu data
app.get('/api/menu', (req, res) => {
  const menuItems = [
    {
      _id: '1',
      name: 'Classic Burger',
      description: 'Juicy beef patty with fresh vegetables and special sauce',
      price: 12.99,
      category: 'lunch',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
      available: true,
      popularity: 45
    },
    {
      _id: '2',
      name: 'Margherita Pizza', 
      description: 'Fresh tomato, mozzarella, and basil on thin crust',
      price: 15.99,
      category: 'dinner',
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400',
      available: true,
      popularity: 38
    },
    {
      _id: '3',
      name: 'Caesar Salad',
      description: 'Crisp romaine with parmesan and caesar dressing',
      price: 9.99,
      category: 'lunch', 
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
      available: true,
      popularity: 27
    },
    {
      _id: '4',
      name: 'Chocolate Brownie',
      description: 'Warm chocolate brownie with vanilla ice cream',
      price: 6.99,
      category: 'desserts',
      image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400',
      available: true,
      popularity: 32
    }
  ];
  res.json(menuItems);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', server: 'running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 Menu API: http://localhost:${PORT}/api/menu`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
  console.log(`✨ Test it: http://localhost:${PORT}`);
});