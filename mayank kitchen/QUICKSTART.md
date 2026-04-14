# 🚀 Quick Start Guide - Mayank Kitchen

## ⚡ Start Using the App

Your development server is already running on: **http://localhost:5179/**

### 📍 Access Points

1. **Client Side** (Customer Interface)
   - URL: `http://localhost:5179/`
   - Features: Browse restaurants, view menus, add to cart, place orders

2. **Admin Side** (Management Interface)
   - URL: `http://localhost:5179/admin/dashboard`
   - Features: Manage orders, restaurants, menu, and view analytics

---

## 🎯 Client Side Walkthrough

### Home Page
- View all available restaurants
- See ratings, delivery time, and fees
- Click on any restaurant to view its menu

### Menu Page
- See all food items from selected restaurant
- View prices and descriptions
- Click "Add" button to add items to cart

### Shopping Cart
- Review all added items
- See subtotal, delivery fee, and total
- Click "Proceed to Checkout" to place order

### Orders Page
- View all your placed orders
- See order ID, total amount, and status
- Track order progression (Pending → Preparing → Completed)

### Profile Page
- View your profile information
- See your personal details
- Edit profile option available

---

## 👨‍💼 Admin Side Walkthrough

### Dashboard
- **Total Orders**: Count of all orders
- **Completed Orders**: Successfully delivered orders
- **Pending Orders**: Waiting to be prepared
- **Revenue**: Total income from orders
- Quick stats for restaurants, menu items, and users

### Orders Management
- Table view of all customer orders
- See customer name, items count, amount, and date
- Update order status:
  - **Preparing**: When order is being prepared
  - **Complete**: When order is ready for delivery

### Menu Management
- Add new menu items with:
  - Item name
  - Price
  - Category
  - Associated restaurant
- Delete items you no longer offer
- See all current menu items

### Restaurant Management
- Add new restaurants with:
  - Name
  - Description
  - Rating
  - Delivery time
  - Delivery fee
- Delete restaurants
- Manage all restaurant information

### Analytics
- View total revenue
- See average order value
- Check top menu items
- View order status summary

### Settings
- Configure platform settings
- Set default delivery fees
- Manage support contact information

---

## 💡 Sample Data

The app comes with sample data:

### Restaurants
1. **Pizza Palace** - Italian cuisine
2. **Burger House** - Fast Food
3. **Sushi Delight** - Asian cuisine

### Menu Items
- Pizza Palace: Margherita Pizza, Pepperoni Pizza
- Burger House: Classic Burger, Cheese Burger
- Sushi Delight: California Roll, etc.

---

## 🧪 Try These Actions

### Client Test Flow
1. Go to home page
2. Click on "Pizza Palace"
3. Click "Add" on "Margherita Pizza"
4. Notice cart counter increases
5. Click Cart in navbar
6. Click "Proceed to Checkout"
7. Go to Orders to see placed order

### Admin Test Flow
1. Go to Admin Dashboard
2. Check statistics
3. Click on "Orders" to see customer order
4. Update order status to "completing"
5. Go to Menu Management
6. Add a new pizza item
7. Go to Analytics to see updated metrics

---

## 🎨 Design Features

✨ **Modern Purple Gradient**: Primary color scheme
🎯 **Responsive Design**: Works on desktop, tablet, and mobile
⚡ **Fast Navigation**: Single Page Application for smooth experience
📱 **Mobile Friendly**: Hamburger menu for small screens
🎪 **Beautiful Cards**: Product and information cards
🔄 **Real-time Updates**: Cart counter updates instantly

---

## 📝 Important Notes

⚠️ **Data Persistence**: Data is stored in memory and resets on page refresh
⚠️ **No Backend**: Currently using mock data from React Context
⚠️ **No Authentication**: No login/signup system yet
⚠️ **Test Data**: All data is for demonstration purposes

---

## 🔧 Available Commands

```bash
# Start dev server (already running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm lint

# View available scripts
npm run
```

---

## 📂 Project Structure

```
Client Side:
- Home.jsx      → List all restaurants
- Menu.jsx      → View restaurant menu
- Cart.jsx      → Shopping cart
- Orders.jsx    → Order history
- Profile.jsx   → User profile

Admin Side:
- Dashboard.jsx           → Stats and metrics
- AdminOrders.jsx         → Order management
- MenuManagement.jsx      → Add/delete menu items
- RestaurantManagement.jsx → Add/delete restaurants
- Analytics.jsx           → Reports and analytics
- Settings.jsx            → Configuration
```

---

## 🌟 Next Steps

1. ✅ Explore both client and admin interfaces
2. ✅ Test adding restaurants and menu items
3. ✅ Place test orders
4. ✅ Update order statuses
5. ✅ Check analytics

---

## 🆘 Troubleshooting

### Server not starting?
```bash
# Make sure you're in the right directory
cd "mayank kitchen"

# Reinstall dependencies
npm install

# Start server
npm run dev
```

### Port already in use?
- The app will automatically try another port (5174, 5175, etc.)
- Check the terminal output for the actual running port

### Styles not loading?
- Hard refresh the browser (Ctrl+Shift+R)
- Clear browser cache if needed

---

## 📞 Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify you're in the correct directory
3. Ensure all npm packages are installed
4. Try clearing cache and reinstalling

---

**Happy Testing! 🍕**

Visit `http://localhost:5179/` now to start!
