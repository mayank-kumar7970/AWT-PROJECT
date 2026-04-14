# 🍕 Mayank Kitchen - Food Delivery Frontend

A complete food delivery system frontend application with both **Client** and **Admin** sides, built with React, Vite, and React Router.

## 🚀 Features

### Client Side
- 🏠 **Home Page**: Browse all available restaurants
- 🍽️ **Menu Management**: View restaurant menus and details
- 🛒 **Shopping Cart**: Add/remove items from cart with quantity management
- 📦 **Orders**: Track your placed orders with status updates
- 👤 **Profile**: View and manage your user profile

### Admin Side
- 📊 **Dashboard**: View overall statistics and quick metrics
- 📦 **Orders Management**: Monitor and update order statuses
- 🍽️ **Menu Management**: Add, edit, and delete menu items
- 🏪 **Restaurant Management**: Manage restaurants and their details
- 📈 **Analytics**: Revenue tracking, average order values, and insights
- ⚙️ **Settings**: Configure platform settings

## 📁 Project Structure

```
src/
├── context/
│   └── FoodContext.jsx          # Global state management
├── client/
│   ├── pages/
│   │   ├── Home.jsx             # Restaurant listing
│   │   ├── Menu.jsx             # Menu items for restaurant
│   │   ├── Cart.jsx             # Shopping cart
│   │   ├── Orders.jsx           # Order history
│   │   └── Profile.jsx          # User profile
│   ├── components/
│   │   └── Navbar.jsx           # Client navigation
│   ├── styles/
│   │   └── *.css                # Component styles
│   └── ClientApp.jsx            # Client app routing
├── admin/
│   ├── pages/
│   │   ├── Dashboard.jsx        # Admin dashboard
│   │   ├── AdminOrders.jsx      # Order management
│   │   ├── MenuManagement.jsx   # Menu CRUD
│   │   ├── RestaurantManagement.jsx # Restaurant CRUD
│   │   ├── Analytics.jsx        # Reports and analytics
│   │   └── Settings.jsx         # Settings
│   ├── components/
│   │   ├── AdminNavbar.jsx      # Admin navigation
│   │   └── AdminSidebar.jsx     # Admin sidebar menu
│   ├── styles/
│   │   └── *.css                # Admin styles
│   └── AdminApp.jsx             # Admin app routing
├── App.jsx                      # Main router
├── App.css                      # Main styles
├── index.css                    # Global styles
└── main.jsx                     # Entry point
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **Routing**: React Router 6.21.0
- **Icons**: React Icons 4.12.0
- **Styling**: CSS3
- **State Management**: React Context API

## 📦 Installation & Setup

1. **Navigate to project directory**
   ```bash
   cd "mayank kitchen"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Client: `http://localhost:5179/`
   - Admin: `http://localhost:5179/admin/dashboard`

## 🎯 Usage

### Accessing Client Side
- Navigate to root URL `/`
- Browse restaurants on home page
- Click restaurant to view menu
- Add items to cart
- Checkout to place order

### Accessing Admin Side
- Navigate to `/admin/dashboard`
- Use sidebar to access different sections
- Manage orders, menu, restaurants, and view analytics

## 🔄 Available Routes

### Client Routes
```
/ - Home
/menu/:restaurantId - Restaurant menu
/cart - Shopping cart
/orders - Order history
/profile - User profile
```

### Admin Routes
```
/admin/dashboard - Dashboard
/admin/orders - Orders management
/admin/menu - Menu management
/admin/restaurants - Restaurant management
/admin/analytics - Analytics
/admin/settings - Settings
```

## 🎨 UI Components

### Client Components
- **Navbar**: Navigation bar with cart counter
- **Restaurant Card**: Display restaurant information
- **Menu Item Card**: Display food items with add to cart
- **Cart Item**: Cart item display with quantity and remove option

### Admin Components
- **AdminNavbar**: Admin header with menu toggle
- **AdminSidebar**: Collapsible sidebar navigation
- **Stats Cards**: Display key metrics
- **Tables**: Order, Menu, and Restaurant management tables

## 💾 State Management

### FoodContext provides:
- **Restaurants**: Array of restaurant objects
- **Menu Items**: Array of food items
- **Cart**: Shopping cart items
- **Orders**: User orders
- **Users**: User data

Functions:
- `addToCart()` - Add item to cart
- `removeFromCart()` - Remove item from cart
- `placeOrder()` - Create new order

## 🎨 Color Scheme

- **Primary**: `#667eea` (Purple Blue)
- **Secondary**: `#764ba2` (Deep Purple)
- **Background**: `#f5f5f5` (Light Gray)
- **Text**: `#333` (Dark Gray)
- **Success**: `#d4edda` (Light Green)
- **Warning**: `#fff3cd` (Light Yellow)
- **Error**: `#ff4757` (Red)

## 📱 Responsive Design

- Desktop: Full layout with all features
- Tablet: Optimized grid layouts
- Mobile: Single column layouts, collapsible sidebars

## 🚀 Build for Production

```bash
npm run build
```

Output files will be in `dist/` directory.

## ✨ Key Features Implemented

- ✅ Dual-mode application (Client & Admin)
- ✅ Shopping cart with add/remove functionality
- ✅ Order placement and tracking
- ✅ Restaurant management (add/delete)
- ✅ Menu management (add/delete items)
- ✅ Order status updates
- ✅ Analytics dashboard
- ✅ Responsive mobile design
- ✅ Beautiful gradient UI
- ✅ Real-time cart counter

## 📋 Future Enhancements

- [ ] User authentication & authorization
- [ ] Real payment integration (Stripe, PayPal)
- [ ] Order tracking with live map
- [ ] Push notifications
- [ ] Restaurant reviews and ratings
- [ ] Wishlist functionality
- [ ] Promo codes and coupons
- [ ] Multiple delivery addresses
- [ ] Advanced restaurant analytics
- [ ] Multi-language support
- [ ] Dark mode support

## 🤝 Backend Integration

This frontend is designed to work with a backend API. To integrate:

1. Replace mock data in `FoodContext.jsx` with API calls
2. Add authentication endpoints
3. Implement payment processing
4. Set up real-time updates with WebSocket

## 📝 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm lint
```

## 🎯 Testing the App

1. **Test Client Features**:
   - Browse home page
   - View restaurants
   - Check menu items
   - Add items to cart
   - Place an order
   - View order history

2. **Test Admin Features**:
   - View dashboard metrics
   - Update order statuses
   - Add new menu items
   - Add new restaurants
   - Check analytics

## 🌐 Deployment

Ready to deploy on:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Google Cloud
- Azure Static Web Apps

## 📞 Support

For issues or features, please create an issue in the repository.

---

**Built with React + Vite | Made with ❤️ for Food Delivery**

Last Updated: March 2026

