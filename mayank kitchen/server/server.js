import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import authRoutes from './routes/authroutes.js';
import recipeRoutes from './routes/reciperoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import restaurantRoutes from './routes/restaurantRoutes.js';
import User from './models/user.js';
import {
  securityHeaders,
  apiLimiter,
  securityLogger,
  sanitizeInput
} from './middleware/security.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middlewares
app.use(securityHeaders);
app.use(securityLogger);
app.use(sanitizeInput);

// CORS configuration with security
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '10mb' })); // Limit payload size
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API rate limiting
app.use('/api/', apiLimiter);

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mayank-kitchen';

const seedAdminUser = async () => {
  try {
    const adminEmail = 'admin@mayank.com';
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin User',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
      });
      console.log('Default admin user seeded.');
    }
  } catch (error) {
    console.error('Failed seeding admin user:', error.message);
  }
};

mongoose
  .connect(mongoUri)
  .then(async () => {
    console.log('MongoDB connected');
    await seedAdminUser();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  });

app.get('/', (req, res) => {
  res.json({ message: 'Mayank Kitchen backend is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/restaurants', restaurantRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
