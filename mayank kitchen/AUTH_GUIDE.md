# 🔐 Complete Authentication & Authorization Guide

## 📋 Overview

This is a **production-ready authentication system** with comprehensive security features including JWT tokens, password hashing, rate limiting, input validation, and role-based access control.

---

## 🚀 Security Features Implemented

### ✅ **Core Security**
- **JWT Token Authentication** - Secure token-based auth with expiration
- **Password Hashing** - bcrypt with 12 salt rounds
- **Password Strength Validation**:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character (!@#$%^&*(),.?":{}|<>)
  
### ✅ **Rate Limiting & DDoS Protection**
- **Auth Endpoints**: Max 5 requests per 15 minutes
- **API Endpoints**: Max 100 requests per 15 minutes
- Prevents brute force attacks and spam

### ✅ **Security Headers (Helmet.js)**
- Content Security Policy (CSP)
- Cross-Origin Resource Sharing (CORS)
- X-Frame-Options (clickjacking protection)
- X-Content-Type-Options (MIME type sniffing)
- HSTS (HTTP Strict Transport Security)

### ✅ **Input Validation & Sanitization**
- Email validation & normalization
- Name validation (letters and spaces only)
- Phone number validation
- Address validation (min 10, max 200 chars)
- XSS prevention through input sanitization

### ✅ **Authorization & Role-Based Access Control**
- **Customer Role**: Can browse, order, view own orders
- **Admin Role**: Can manage restaurants, menus, orders, analytics
- Middleware-based role checking

### ✅ **Secure CORS Configuration**
- Restricted to frontend URL only
- Credentials allowed on same-origin requests
- Limited HTTP methods (GET, POST, PUT, DELETE)

---

## 👥 Test User Accounts

### 🛒 Customer Accounts

| Email | Password | Name | Role |
|-------|----------|------|------|
| mayank@gmail.com | MAYANK@123456! | MAYANK KUMAR | Customer |
| test@example.com | Test@12345! | Test User | Customer |

### 👨‍💼 Admin Account

| Email | Password | Name | Role |
|-------|----------|------|------|
| admin@mayank.com | Admin@12345! | Admin User | Admin |

---

## 🔑 API Authentication

### Base URL
```
http://localhost:5000/api
```

### Token Format
All authenticated requests require an Authorization header:
```
Authorization: Bearer <JWT_TOKEN>
```

### JWT Payload
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "customer",
  "iat": 1234567890,
  "exp": 1234654290
}
```

---

## 📡 Authentication Endpoints

### 1. **Register New User**
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "phone": "+1234567890",
  "address": "123 Main St, City, State 12345"
}
```

**Response (201 Created):**
```json
{
  "user": {
    "id": "69dcb1242634b969fa0154df",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Registration successful"
}
```

**Validation Rules:**
- Name: 2-50 characters, letters and spaces only
- Email: Valid email format (normalized)
- Password: Minimum 8 characters with uppercase, lowercase, number, and special character
- Phone: Valid phone number format (optional)
- Address: 10-200 characters (optional)

**Security:**
- Rate limited to 5 requests per 15 minutes
- Password strength validated
- Email uniqueness checked
- Password hashed with bcrypt (12 rounds)

---

### 2. **Login User**
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": "69dcb1242634b969fa0154df",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

**Security:**
- Rate limited to 5 requests per 15 minutes
- Prevents brute force attacks
- Password compared using bcrypt
- Security logs all attempts
- Generic error messages for security

**Error Response (401 Unauthorized):**
```json
{
  "error": "Invalid email or password"
}
```

---

### 3. **Verify Token**
**GET** `/api/auth/verify`

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Response (200 OK):**
```json
{
  "valid": true,
  "user": {
    "id": "69dcb1242634b969fa0154df",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

**Error Response (401 Unauthorized):**
```json
{
  "error": "Invalid token" or "Token has expired"
}
```

---

### 4. **Forgot Password** (Placeholder)
**POST** `/api/auth/forgot-password`

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response (200 OK):**
```json
{
  "message": "If an account with this email exists, a password reset link has been sent."
}
```

---

## 🔒 Protected API Endpoints

### Restaurants API
**GET** `/api/restaurants` - ✅ Public (no auth needed)
**POST** `/api/restaurants` - 🔒 Admin only
**DELETE** `/api/restaurants/:id` - 🔒 Admin only

### Recipes API
**GET** `/api/recipes` - ✅ Public
**POST** `/api/recipes` - 🔒 Authentication required
**PUT** `/api/recipes/:id` - 🔒 Authentication required
**DELETE** `/api/recipes/:id` - 🔒 Authentication required

### Orders API
**GET** `/api/orders` - 🔒 Authentication required
**POST** `/api/orders` - 🔒 Authentication required
**PUT** `/api/orders/:id` - 🔒 Admin only

---

## 🧪 Testing Authentication

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "phone": "+1234567890",
    "address": "123 Main St, City"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

**Access Protected Endpoint:**
```bash
curl -X GET http://localhost:5000/api/orders \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🎯 Frontend Implementation Example

### Store Token
```javascript
// After login/register
const { token } = response.data;
localStorage.setItem('authToken', token);
localStorage.setItem('user', JSON.stringify(response.data.user));
```

### Use Token in Requests
```javascript
// axios or fetch
const token = localStorage.getItem('authToken');

const config = {
  headers: {
    'Authorization': `Bearer ${token}`
  }
};

// Using Axios
axios.post('/api/orders', orderData, config);

// Using Fetch
fetch('http://localhost:5000/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(orderData)
});
```

### Check Token Validity
```javascript
async function verifyToken() {
  const token = localStorage.getItem('authToken');
  
  const response = await fetch('http://localhost:5000/api/auth/verify', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  if (!response.ok) {
    // Token expired or invalid - redirect to login
    localStorage.removeItem('authToken');
    window.location.href = '/login';
  }
  
  return response.json();
}
```

---

## 📊 Authorization Levels

### 🟢 **Customer Role**
- View restaurants ✅
- View menu items ✅
- Place orders ✅
- View own orders ✅
- Edit own profile ✅
- Cannot manage menu ❌
- Cannot manage restaurants ❌
- Cannot view analytics ❌

### 🔴 **Admin Role**
- Do everything customers can do ✅
- Manage restaurants (CRUD) ✅
- Manage menu items (CRUD) ✅
- View all orders ✅
- Update order status ✅
- View analytics ✅
- Configure settings ✅

---

## 🔐 Password Security Requirements

**Password must contain:**
1. **Minimum 8 characters** - Protection against dictionary attacks
2. **Uppercase letter (A-Z)** - Increases complexity
3. **Lowercase letter (a-z)** - Further complexity
4. **Number (0-9)** - Numeric requirement
5. **Special character** - !@#$%^&*(),.?":{}|<>

**Examples of Valid Passwords:**
```
✅ MyPass@123
✅ Secure#Pass456
✅ Admin!2024Key
```

**Examples of Invalid Passwords:**
```
❌ password       (no uppercase, number, or special char)
❌ Pass123        (no special character)
❌ PASSword!      (no number)
❌ Pass@1         (only 6 characters)
```

---

## 🚨 Security Best Practices

### For Users
1. ✅ Use strong, unique passwords
2. ✅ Never share your token
3. ✅ Clear localStorage when logging out
4. ✅ Never store sensitive data in browser
5. ✅ Always use HTTPS in production

### For Developers
1. ✅ Update **JWT_SECRET** in `.env` (unique, strong)
2. ✅ Never commit `.env` file to git
3. ✅ Keep dependencies updated
4. ✅ Use HTTPS in production
5. ✅ Implement refresh tokens for long sessions
6. ✅ Log all authentication events
7. ✅ Regular security audits

---

## 🛡️ Environment Configuration

### `.env` File
```env
# Authentication
JWT_SECRET=mayank-kitchen-super-secure-jwt-secret-key-2026-production-ready
BCRYPT_ROUNDS=12

# CORS
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW=15           # minutes
RATE_LIMIT_MAX_REQUESTS=100    # per window
AUTH_RATE_LIMIT_MAX=5          # login/register attempts

# Security
NODE_ENV=development
```

---

## 📈 Rate Limiting Details

### Authentication Endpoints (5 requests per 15 minutes)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`

**Response when rate limited (429 Too Many Requests):**
```json
{
  "error": "Too many authentication attempts, please try again later."
}
```

### General API Endpoints (100 requests per 15 minutes)
**Response when rate limited:**
```json
{
  "error": "Too many requests, please try again later."
}
```

---

## 🔄 Token Lifecycle

### Token Creation
- Created during login/register
- Validity: 7 days
- Issued with timestamp and issuer info

### Token Usage
- Include in Authorization header
- Verified on each protected request
- User extracted from token payload

### Token Expiration
- Automatically expires after 7 days
- Cannot be refreshed (need to login again)
- Clear message when expired

---

## ✨ Additional Security Features

### Helmet.js Headers
✅ Prevents clickjacking (X-Frame-Options)  
✅ Prevents MIME type sniffing (X-Content-Type-Options)  
✅ Enforces HTTPS (HSTS)  
✅ Content Security Policy enforcement  
✅ Cross-Origin Resource Policy control  

### Input Sanitization
✅ XSS prevention (script removal)  
✅ HTML tag stripping  
✅ Email normalization  
✅ Whitespace trimming  

### Security Logging
✅ All authentication attempts logged  
✅ IP addresses tracked  
✅ User agent information recorded  
✅ Failed login attempts monitored  

---

## 🆚 Status Codes Reference

| Code | Meaning | Example |
|------|---------|---------|
| **200** | OK | Login successful, token verified |
| **201** | Created | New user registered |
| **400** | Bad Request | Invalid input, validation failed |
| **401** | Unauthorized | Invalid credentials, expired token |
| **403** | Forbidden | Admin access required |
| **409** | Conflict | Email already registered |
| **429** | Too Many Requests | Rate limit exceeded |
| **500** | Server Error | Database error, server issue |

---

## 🎓 Complete Flow Example

### 1. User Registration
```
POST /api/auth/register
Body: {name, email, password, phone, address}
↓
Validates input (strength, format)
↓
Checks email uniqueness
↓
Hashes password with bcrypt
↓
Stores in database
↓
Creates JWT token
↓
Returns token to client
```

### 2. User Login
```
POST /api/auth/login
Body: {email, password}
↓
Finds user by email
↓
Compares password with bcrypt
↓
Creates JWT token
↓
Returns token to client
```

### 3. Protected Request
```
GET /api/orders
Header: Authorization: Bearer <token>
↓
Extracts token
↓
Verifies signature
↓
Checks expiration
↓
Extracts user info
↓
Returns data if valid
↓
Denies if invalid/expired
```

---

## 🐛 Troubleshooting

### "Invalid email or password"
- Email doesn't match case-sensitive check
- Password incorrect
- User doesn't exist

### "Token is missing" or "Invalid token"
- Authorization header not sent
- Token malformed
- Token from different server

### "Token has expired"
- Token older than 7 days
- Need to login again

### "Too many authentication attempts"
- Made 5+ login attempts in 15 minutes
- Wait 15 minutes before trying again

### "Validation failed"
- Check password strength requirements
- Verify email format
- Ensure name contains only letters/spaces

---

## 📞 Support

For issues or questions about authentication:
1. Check error message and response code
2. Review validation rules
3. Verify token format
4. Check rate limit status
5. Consult logs (server console)


{
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  phone: "555-0101",
  address: "123 Main St, City, State 12345",
  role: "customer"
}
```

Admin data:
```javascript
{
  id: 1,
  name: "Admin User",
  email: "admin@mayank.com",
  role: "admin"
}
```

---

## 🚀 **NEXT STEPS FOR PRODUCTION**

### Backend Integration
1. Create user registration API
2. Implement password hashing
3. Generate JWT tokens
4. Add email verification
5. Implement password reset

### Database
1. Store users in database
2. Store orders in database
3. Manage sessions
4. Track user activity

### Advanced Auth
1. Two-factor authentication
2. Social login (Google, Facebook)
3. Role-based access control
4. User permissions system
5. Admin roles and capabilities

---

## 🆘 **TROUBLESHOOTING**

### Login Not Working
- Check email and password spelling
- Ensure browser has localStorage enabled
- Check browser console for errors
- Try clearing browser cache

### Session Lost
- Sessions stored in localStorage
- Persist across browser refresh
- Clear localStorage to logout

### Can't Access Admin
- Go to `/admin/login` directly
- Use admin credentials only
- Check if already logged in as user

### Pages Redirecting
- Check if you're logged in
- Login page will auto-redirect if already logged in
- Use logout button to exit

---

## 💾 **MOCK DATA LOCATIONS**

All mock data is stored in:
```
src/context/FoodContext.jsx
```

Key data:
- `mockUsers` - Customer accounts
- `mockAdmins` - Admin accounts
- `restaurants` - Restaurant data
- `menuItems` - Food items
- `orders` - Sample orders

---

**Ready to test? Start with a demo login now! 🎉**

Last Updated: March 2026
