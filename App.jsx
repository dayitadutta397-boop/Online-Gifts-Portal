import React, { useState } from "react";
import Home from "./components/Home/Home";
import Footer from "./components/Footer/Footer";
import AddToCartModal from "./components/AddToCartModal/AddToCartModal";
import Checkout from "./components/Checkout/Checkout"; // <-- ADD THIS
import Chatbot from "./components/Chatbot/Chatbot";
import { FaComments } from "react-icons/fa";

const App = () => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [showCart, setShowCart] = useState(false);

  // Checkout modal state
  const [showCheckout, setShowCheckout] = useState(false);

  // Chatbot toggle
  const [openBot, setOpenBot] = useState(false);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);

      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, qty: 1 }];
    });

    setShowCart(true);
  };

  // WISHLIST
  const toggleWishlist = (product) => {
    const exists = wishlist.find((p) => p.id === product.id);

    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  };

  return (
    <div>
      <Home
        addToCart={addToCart}
        toggleWishlist={toggleWishlist}
        wishlist={wishlist}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        openCart={() => setShowCart(true)}
      />

      {/* CART MODAL */}
      {showCart && (
        <AddToCartModal
          cart={cart}
          setCart={setCart}
          onClose={() => setShowCart(false)}
          openCheckout={() => {
            setShowCart(false);     // close cart modal
            setShowCheckout(true);  // open checkout modal
          }}
        />
      )}

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <Checkout
          cart={cart}
          onClose={() => setShowCheckout(false)}
          onPaymentSuccess={(receipt) => {
            alert("Payment Successful! Receipt: " + receipt);
            setCart([]); 
            setShowCheckout(false);
          }}
        />
      )}

      {/* CHATBOT */}
      <Chatbot isOpen={openBot} onClose={() => setOpenBot(false)} />

      {/* Floating Chatbot Button */}
      <button
        className="fixed bottom-5 right-5 bg-pink-600 text-white p-4 rounded-full shadow-xl z-50"
        onClick={() => setOpenBot(true)}
      >
        <FaComments size={22} />
      </button>

      <Footer />
    </div>
  );
};

export default App;
