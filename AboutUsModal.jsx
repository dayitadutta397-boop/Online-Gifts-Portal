import React from "react";
import { IoClose } from "react-icons/io5";

const AboutUsModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl w-[400px] relative shadow-lg">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-purple-600 text-2xl"
        >
          <IoClose />
        </button>

        <h2 className="text-2xl font-bold mb-4 text-orange-600">About Us</h2>

        <p className="text-gray-700 leading-relaxed">
          Welcome to <strong>GiftEase</strong>!  
          We help you find the perfect gifts for every occasion — birthdays,
          anniversaries, weddings, festivals and more.
          <br /><br />
          Our mission is to make gifting simple, fast, and joyful.
        </p>
      </div>
    </div>
  );
};

export default AboutUsModal;
