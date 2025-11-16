import React from "react";
import { FaTrash } from "react-icons/fa";

const WishlistModal = ({ open, onClose, wishlist, toggleWishlist, addToCart }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999]">
      <div className="bg-white w-[90%] max-w-[800px] p-6 rounded-2xl shadow-xl relative">

        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-xl text-gray-600 hover:text-red-500"
          onClick={onClose}
        >
          ✖
        </button>

        <h2 className="text-3xl font-bold text-pink-600 mb-5">My Wishlist ❤️</h2>

        {wishlist.length === 0 ? (
          <p className="text-gray-600 text-lg text-center py-10">
            Your wishlist is empty!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-[60vh] overflow-y-auto pr-2">

            {wishlist.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl shadow p-4 relative hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-xl mb-3"
                />

                {/* Remove button */}
                <button
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-100"
                >
                  <FaTrash className="text-red-500" />
                </button>

                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-pink-500 font-medium mb-3">{item.price}</p>

                <button
                  onClick={() => addToCart(item)}
                  className="w-full bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistModal;
