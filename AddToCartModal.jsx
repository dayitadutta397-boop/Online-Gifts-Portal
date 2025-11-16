import React from "react";
import { FaTrash } from "react-icons/fa";
import "./AddToCartModal.css";

const AddToCartModal = ({ cart = [], setCart, onClose, openCheckout }) => {

  // Increase quantity
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  // Remove item from cart
  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🔥 FIX NaN — Convert "₹799" to 799 safely
  const totalPrice = cart.reduce((acc, item) => {
    const numericPrice = Number(
      item.price.toString().replace(/[^0-9.-]+/g, "")
    );
    return acc + numericPrice * (item.qty || 1);
  }, 0);

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        {/* Header */}
        <div className="modal-header">
          <h2>My Cart 🛒</h2>
          <button className="close-btn" onClick={onClose}>✖</button>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <p className="empty-text">Your cart is empty</p>
        ) : (
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-card">
                <img src={item.image} alt={item.title} className="cart-img" />

                <div className="cart-info">
                  <h3>{item.title}</h3>

                  {/* Show Correct Price */}
                  <p className="price">₹{item.price}</p>

                  {/* Quantity Box */}
                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer: Total + Checkout */}
        {cart.length > 0 && (
          <div className="modal-footer">
            <h3>Total: ₹{totalPrice}</h3>

            <button
              className="checkout-btn"
              onClick={() => {
                onClose();
                openCheckout();
              }}
            >
              Checkout
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddToCartModal;
