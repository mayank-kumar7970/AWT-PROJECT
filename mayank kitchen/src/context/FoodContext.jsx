import React, { createContext, useState } from 'react';

export const FoodContext = createContext();

export const FoodProvider = ({ children }) => {
  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentAdmin, setCurrentAdmin] = useState(() => {
    const saved = localStorage.getItem('currentAdmin');
    return saved ? JSON.parse(saved) : null;
  });

  const [authToken, setAuthToken] = useState(() => localStorage.getItem('authToken') || null);
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('adminToken') || null);

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  // Mock Users Database
  const mockUsers = [
    { id: 1, name: "John Doe", email: "john@example.com", password: "user123", phone: "555-0101", address: "123 Main St, City, State 12345", role: "customer" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", password: "user123", phone: "555-0102", address: "456 Oak Ave, City, State 12345", role: "customer" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", password: "user123", phone: "555-0103", address: "789 Pine Rd, City, State 12345", role: "customer" },
  ];

  // Mock Admins Database
  const mockAdmins = [
    { id: 1, name: "Admin User", email: "admin@mayank.com", password: "admin123", role: "admin" },
    { id: 2, name: "Manager", email: "manager@mayank.com", password: "admin123", role: "admin" },
  ];

  const [restaurants, setRestaurants] = useState([
    {
      id: 1,
      name: "Pizza Palace",
      image: "🍕",
      rating: 4.5,
      deliveryTime: "30-40 min",
      deliveryFee: "$2",
      description: "Delicious pizzas and Italian food",
      cuisine: "Italian",
      status: "Open"
    },
    {
      id: 2,
      name: "Burger House",
      image: "🍔",
      rating: 4.3,
      deliveryTime: "20-30 min",
      deliveryFee: "$1.5",
      description: "Fresh burgers and fries",
      cuisine: "American",
      status: "Open"
    },
    {
      id: 3,
      name: "Sushi Delight",
      image: "🍣",
      rating: 4.8,
      deliveryTime: "35-45 min",
      deliveryFee: "$3",
      description: "Premium sushi and Asian cuisine",
      cuisine: "Japanese",
      status: "Open"
    },
    {
      id: 4,
      name: "Taco Fiesta",
      image: "🌮",
      rating: 4.4,
      deliveryTime: "25-35 min",
      deliveryFee: "$2",
      description: "Authentic Mexican cuisine",
      cuisine: "Mexican",
      status: "Open"
    },
    {
      id: 5,
      name: "Noodle Kingdom",
      image: "🍜",
      rating: 4.6,
      deliveryTime: "30-40 min",
      deliveryFee: "$2.5",
      description: "Asian noodles and soups",
      cuisine: "Asian",
      status: "Open"
    }
  ]);

  const [menuItems, setMenuItems] = useState([
    // Pizza Palace
    { id: 1, restaurantId: 1, name: "Margherita Pizza", price: 12.99, category: "Pizza", image: "🍕", description: "Classic cheese pizza" },
    { id: 2, restaurantId: 1, name: "Pepperoni Pizza", price: 14.99, category: "Pizza", image: "🍕", description: "Loaded with pepperoni" },
    { id: 3, restaurantId: 1, name: "Veggie Pizza", price: 13.99, category: "Pizza", image: "🍕", description: "Fresh vegetables" },
    { id: 4, restaurantId: 1, name: "Garlic Bread", price: 4.99, category: "Appetizer", image: "🥖", description: "Crispy garlic bread" },
    
    // Burger House
    { id: 5, restaurantId: 2, name: "Classic Burger", price: 8.99, category: "Burger", image: "🍔", description: "Juicy beef burger" },
    { id: 6, restaurantId: 2, name: "Cheese Burger", price: 9.99, category: "Burger", image: "🍔", description: "With melted cheddar" },
    { id: 7, restaurantId: 2, name: "Bacon Burger", price: 10.99, category: "Burger", image: "🍔", description: "Crispy bacon added" },
    { id: 8, restaurantId: 2, name: "French Fries", price: 3.99, category: "Sides", image: "🍟", description: "Golden crispy fries" },
    { id: 9, restaurantId: 2, name: "Onion Rings", price: 4.49, category: "Sides", image: "🧅", description: "Crispy onion rings" },
    
    // Sushi Delight
    { id: 10, restaurantId: 3, name: "California Roll", price: 15.99, category: "Sushi", image: "🍣", description: "Crab and avocado" },
    { id: 11, restaurantId: 3, name: "Spicy Tuna Roll", price: 16.99, category: "Sushi", image: "🍣", description: "Spicy and delicious" },
    { id: 12, restaurantId: 3, name: "Dragon Roll", price: 18.99, category: "Sushi", image: "🍣", description: "Premium sushi roll" },
    { id: 13, restaurantId: 3, name: "Miso Soup", price: 5.99, category: "Soup", image: "🍲", description: "Traditional miso soup" },
    
    // Taco Fiesta
    { id: 14, restaurantId: 4, name: "Chicken Tacos", price: 9.99, category: "Tacos", image: "🌮", description: "Three soft tacos" },
    { id: 15, restaurantId: 4, name: "Beef Tacos", price: 10.99, category: "Tacos", image: "🌮", description: "Three spicy tacos" },
    { id: 16, restaurantId: 4, name: "Burrito", price: 11.99, category: "Burrito", image: "🌯", description: "Loaded burrito" },
    
    // Noodle Kingdom
    { id: 17, restaurantId: 5, name: "Pad Thai", price: 10.99, category: "Noodles", image: "🍜", description: "Thai stir-fried noodles" },
    { id: 18, restaurantId: 5, name: "Ramen", price: 11.99, category: "Noodles", image: "🍜", description: "Hot Japanese ramen" },
    { id: 19, restaurantId: 5, name: "Spring Rolls", price: 6.99, category: "Appetizer", image: "🥠", description: "Crispy spring rolls" },
  ]);

  const [cart, setCart] = useState([]);
  
  const [orders, setOrders] = useState([
    {
      id: 1,
      customerName: "John Doe",
      customerId: 1,
      restaurantId: 1,
      restaurantName: "Pizza Palace",
      items: [
        { id: 1, name: "Margherita Pizza", price: 12.99, quantity: 2 },
        { id: 4, name: "Garlic Bread", price: 4.99, quantity: 1 }
      ],
      total: 30.97,
      status: 'completed',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      address: "123 Main St, City, State 12345"
    },
    {
      id: 2,
      customerName: "Jane Smith",
      customerId: 2,
      restaurantId: 2,
      restaurantName: "Burger House",
      items: [
        { id: 5, name: "Classic Burger", price: 8.99, quantity: 2 },
        { id: 8, name: "French Fries", price: 3.99, quantity: 2 }
      ],
      total: 25.96,
      status: 'preparing',
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
      address: "456 Oak Ave, City, State 12345"
    },
    {
      id: 3,
      customerName: "Mike Wilson",
      customerId: 3,
      restaurantId: 3,
      restaurantName: "Sushi Delight",
      items: [
        { id: 10, name: "California Roll", price: 15.99, quantity: 1 },
        { id: 13, name: "Miso Soup", price: 5.99, quantity: 1 }
      ],
      total: 21.98,
      status: 'pending',
      createdAt: new Date(),
      address: "789 Pine Rd, City, State 12345"
    }
  ]);

  const [users, setUsers] = useState(mockUsers);

  // Authentication Functions
  const loginUser = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        return { success: false, error: data.error || 'Invalid email or password' };
      }

      const user = data.user;
      setCurrentUser(user);
      setAuthToken(data.token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('authToken', data.token);
      return { success: true, user };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Unable to login. Please try again.' };
    }
  };

  const loginAdmin = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        return { success: false, error: data.error || 'Invalid email or password' };
      }

      if (data.user.role !== 'admin') {
        return { success: false, error: 'Admin access required' };
      }

      const adminWithoutPassword = data.user;
      setCurrentAdmin(adminWithoutPassword);
      setAdminToken(data.token);
      localStorage.setItem('currentAdmin', JSON.stringify(adminWithoutPassword));
      localStorage.setItem('adminToken', data.token);
      return { success: true, admin: adminWithoutPassword };
    } catch (error) {
      console.error('Admin login error:', error);
      return { success: false, error: 'Unable to authenticate. Please try again.' };
    }
  };

  const signupUser = async (name, email, password, phone, address) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone, address }),
      });

      const data = await response.json();
      if (!response.ok) {
        return { success: false, error: data.error || 'Unable to create account' };
      }

      const user = data.user;
      setCurrentUser(user);
      setAuthToken(data.token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('authToken', data.token);
      return { success: true, user };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Unable to create account. Please try again.' };
    }
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setAuthToken(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
  };

  const logoutAdmin = () => {
    setCurrentAdmin(null);
    setAdminToken(null);
    localStorage.removeItem('currentAdmin');
    localStorage.removeItem('adminToken');
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: orders.length + 1,
      ...orderData,
      status: 'pending',
      createdAt: new Date()
    };
    setOrders([...orders, newOrder]);
    setCart([]);
    return newOrder;
  };

  return (
    <FoodContext.Provider value={{
      // Auth
      currentUser,
      currentAdmin,
      loginUser,
      loginAdmin,
      signupUser,
      logoutUser,
      logoutAdmin,
      mockUsers,
      mockAdmins,
      
      // Data
      restaurants,
      menuItems,
      cart,
      orders,
      users,
      authToken,
      adminToken,
      
      // Functions
      addToCart,
      removeFromCart,
      placeOrder,
      setMenuItems,
      setRestaurants,
      setOrders,
      setUsers
    }}>
      {children}
    </FoodContext.Provider>
  );
};
