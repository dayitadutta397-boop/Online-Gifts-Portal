import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Products from '../Products/Products'
import WishlistModal from '../WishlistModal/WishlistModal'

const Home = ({ addToCart, toggleWishlist, wishlist, searchQuery, setSearchQuery, openCart }) => {

  const [openWishlist, setOpenWishlist] = React.useState(false);

  return (
    <div>

      {/* NAVBAR */}
      <Navbar 
        setSearchQuery={setSearchQuery}
        openWishlist={() => setOpenWishlist(true)}
        openCart={openCart}   // << 🔥 Correct cart modal trigger
      />

      <Hero />
      <Category />

      <Products
        addToCart={addToCart}     // << Normal add to cart (App handles modal)
        toggleWishlist={toggleWishlist}
        wishlist={wishlist}
        searchQuery={searchQuery}
      />

      {/* WISHLIST MODAL */}
      <WishlistModal
        open={openWishlist}
        onClose={() => setOpenWishlist(false)}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        addToCart={addToCart}
      />

    </div>
  )
}

export default Home;
