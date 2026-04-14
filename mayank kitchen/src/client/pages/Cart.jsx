import React, { useContext } from 'react';
import { FoodContext } from '../../context/FoodContext';
import { FiTrash2 } from 'react-icons/fi';
import '../styles/Cart.css';

const Cart = () => {
  const { cart, removeFromCart, placeOrder } = useContext(FoodContext);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Cart is empty!');
      return;
    }
    const order = placeOrder({
      items: cart,
      total,
      customerName: 'mayank',
      address: '123 marwadi university'
    });
    alert(`Order placed successfully! Order ID: ${order.id}`);
  };

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-info">
                  <span className="item-image">{item.image}</span>
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p>Qty: {item.quantity}</p>
                  </div>
                </div>
                <div className="item-price">
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery:</span>
              <span>$2.00</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${(total + 2).toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
