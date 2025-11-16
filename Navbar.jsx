import React, { useState } from "react";
import { FaHeart } from "react-icons/fa6";
import { GiShoppingBag } from "react-icons/gi";
import { FaSearch } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";

import SignInModal from "../SignInModal/SignInModal";
import SignUpModal from "../SignUpModal/SignUpModal";
import ContactUsModal from "../ContactUsModal/ContactUsModal";
import AboutUsModal from "../AboutUsModal/AboutUsModal";

const Navbar = ({ setSearchQuery, openWishlist, openCart }) => {
  const [openSignIn, setOpenSignIn] = useState(false);
  const [openSignUp, setOpenSignUp] = useState(false);
  const [openContact, setOpenContact] = useState(false);
  const [openAbout, setOpenAbout] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="bg-white fixed top-0 left-0 right-0 shadow-md z-50">
      <nav className="max-w-[1400px] mx-auto px-10 h-[14vh] flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-3xl font-bold text-orange-600">GiftEase</h1>

        {/* DESKTOP MENU */}
        <ul className="md:flex hidden items-center gap-x-10">
          <li><a className="font-semibold hover:text-orange-500">Home</a></li>

          <li>
            <button
              onClick={() => setOpenAbout(true)}
              className="font-semibold hover:text-orange-500"
            >
              About Us
            </button>
          </li>

          <li>
            <button
              onClick={() => setOpenContact(true)}
              className="font-semibold hover:text-orange-500"
            >
              Contact Us
            </button>
          </li>

          <li>
            <button
              onClick={() => setOpenSignIn(true)}
              className="font-semibold hover:text-orange-500"
            >
              Sign In
            </button>
          </li>
        </ul>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-x-5">

          {/* Search Bar */}
          <div className="hidden md:flex p-1 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              placeholder="Search..."
              className="h-[5vh] px-3 focus:outline-none"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl">
              <FaSearch />
            </button>
          </div>

          {/* Wishlist Icon */}
          <button 
            onClick={openWishlist}
            className="text-2xl hover:text-orange-500"
          >
            <FaHeart />
          </button>

          {/* Cart Icon (FIXED) */}
          <button
            onClick={openCart}
            className="text-2xl hover:text-orange-500"
          >
            <GiShoppingBag />
          </button>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-3xl hover:text-orange-500"
            onClick={() => setShowMenu(!showMenu)}
          >
            <IoMenu />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      {showMenu && (
        <div className="md:hidden bg-orange-100 p-6 text-center shadow-lg">
          <p className="py-2 font-semibold">Home</p>

          <p
            className="py-2 font-semibold"
            onClick={() => {
              setShowMenu(false);
              setOpenAbout(true);
            }}
          >
            About Us
          </p>

          <p
            className="py-2 font-semibold"
            onClick={() => {
              setShowMenu(false);
              setOpenContact(true);
            }}
          >
            Contact Us
          </p>

          <button
            onClick={() => {
              setShowMenu(false);
              setOpenSignIn(true);
            }}
            className="py-2 font-semibold text-orange-600"
          >
            Sign In
          </button>

          {/* Mobile Search */}
          <div className="mt-4 flex p-1 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 px-3 focus:outline-none"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-gradient-to-b from-red-600 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-lg">
              <FaSearch />
            </button>
          </div>
        </div>
      )}

      {/* MODALS */}
      <SignInModal
        open={openSignIn}
        onClose={() => setOpenSignIn(false)}
        openSignUp={() => {
          setOpenSignIn(false);
          setOpenSignUp(true);
        }}
      />

      <SignUpModal
        open={openSignUp}
        onClose={() => setOpenSignUp(false)}
      />

      <ContactUsModal
        open={openContact}
        onClose={() => setOpenContact(false)}
      />

      <AboutUsModal
        open={openAbout}
        onClose={() => setOpenAbout(false)}
      />
    </header>
  );
};

export default Navbar;
