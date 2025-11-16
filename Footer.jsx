import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-pink-100 text-gray-800 py-10 mt-16">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-pink-600">GiftEase</h2>
          <p className="mt-4 text-sm leading-6">
            Your one-stop online shop for perfect gifts for every occasion —
            birthdays, weddings, anniversaries, and more!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-pink-600">Home</a></li>
            <li><a href="/birthday" className="hover:text-pink-600">Birthday Gifts</a></li>
            <li><a href="/wedding" className="hover:text-pink-600">Wedding Gifts</a></li>
            <li><a href="/anniversary" className="hover:text-pink-600">Anniversary Gifts</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Customer Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-pink-600">FAQs</a></li>
            <li><a href="#" className="hover:text-pink-600">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-pink-600">Contact Us</a></li>
            <li><a href="#" className="hover:text-pink-600">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="bg-white p-2 rounded-full shadow hover:bg-pink-500 hover:text-white transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-white p-2 rounded-full shadow hover:bg-pink-500 hover:text-white transition">
              <FaInstagram />
            </a>
            <a href="#" className="bg-white p-2 rounded-full shadow hover:bg-pink-500 hover:text-white transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-white p-2 rounded-full shadow hover:bg-pink-500 hover:text-white transition">
              <FaPinterestP />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-300 pt-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} GiftEase. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
