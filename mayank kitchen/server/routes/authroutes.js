import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';
import {
  authLimiter,
  validateRegistration,
  validateLogin,
  handleValidationErrors,
  validatePassword
} from '../middleware/security.js';

const router = express.Router();

// Enhanced token creation with better security
const createToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
      iat: Math.floor(Date.now() / 1000)
    },
    process.env.JWT_SECRET || 'your-secret-key-here',
    {
      expiresIn: '7d',
      issuer: 'mayank-kitchen-api',
      audience: 'mayank-kitchen-users'
    }
  );
};

// Secure registration with validation
router.post('/register',
  authLimiter,
  validateRegistration,
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, email, password, phone, address } = req.body;

      // Check password strength
      const passwordError = validatePassword(password);
      if (passwordError) {
        return res.status(400).json({ error: passwordError });
      }

      // Check for existing user
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return res.status(409).json({ error: 'Email already registered' });
      }

      // Hash password with higher salt rounds
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user
      const user = new User({
        name: name.trim(),
        email: email.toLowerCase(),
        password: hashedPassword,
        phone: phone ? phone.trim() : undefined,
        address: address ? address.trim() : undefined
      });

      await user.save();

      const token = createToken(user);

      // Log successful registration
      console.log(`[SECURITY] New user registered: ${email}`);

      res.status(201).json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token,
        message: 'Registration successful'
      });
    } catch (error) {
      console.error('[SECURITY] Registration error:', error.message);
      res.status(500).json({ error: 'Unable to register user' });
    }
  }
);

// Secure login with rate limiting and enhanced validation
router.post('/login',
  authLimiter,
  validateLogin,
  handleValidationErrors,
  async (req, res) => {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        console.log(`[SECURITY] Failed login attempt: ${email} - User not found`);
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // Verify password
      const passwordMatches = await bcrypt.compare(password, user.password);
      if (!passwordMatches) {
        console.log(`[SECURITY] Failed login attempt: ${email} - Wrong password`);
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = createToken(user);

      // Log successful login
      console.log(`[SECURITY] Successful login: ${email}`);

      res.json({
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        },
        token,
        message: 'Login successful'
      });
    } catch (error) {
      console.error('[SECURITY] Login error:', error.message);
      res.status(500).json({ error: 'Unable to login' });
    }
  }
);

// Password reset request (placeholder for future implementation)
router.post('/forgot-password',
  authLimiter,
  async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      // In a real application, you would:
      // 1. Check if user exists
      // 2. Generate a reset token
      // 3. Send email with reset link
      // 4. Store token in database with expiration

      console.log(`[SECURITY] Password reset requested for: ${email}`);

      res.json({
        message: 'If an account with this email exists, a password reset link has been sent.'
      });
    } catch (error) {
      console.error('[SECURITY] Forgot password error:', error.message);
      res.status(500).json({ error: 'Unable to process request' });
    }
  }
);

// Verify token endpoint
router.get('/verify',
  async (req, res) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ error: 'Authorization header missing' });
      }

      const token = authHeader.split(' ')[1];
      if (!token) {
        return res.status(401).json({ error: 'Token is missing' });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-here');

      // Check if token is expired
      if (decoded.exp && decoded.exp < Date.now() / 1000) {
        return res.status(401).json({ error: 'Token has expired' });
      }

      res.json({
        valid: true,
        user: {
          id: decoded.id,
          email: decoded.email,
          role: decoded.role
        }
      });
    } catch (error) {
      res.status(401).json({ error: 'Invalid token' });
    }
  }
);

export default router;
