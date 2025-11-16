import React, { useState } from 'react'
import Heading from '../Heading/Heading'

// Images
import Cake from '../../assets/A6.png'
import AnniversaryGift from '../../assets/image4.png'
import Bouquet from '../../assets/A1.png'
import Frame from '../../assets/A4.png'
import Plants from '../../assets/A3.png'
import Personal from '../../assets/A2.png'
import Cusion from '../../assets/A5.png'
import Choco from '../../assets/A7.png'
import Lamp from '../../assets/A8.png'
import With from '../../assets/image1.png'
import Hamper from '../../assets/bday.png'
import Flower from '../../assets/fl.png'
import Pendant from '../../assets/PB.png'
import Teddy from '../../assets/B4.png'
import Perfume from '../../assets/B5.png'
import Bday from '../../assets/B2.png'
import Mug from '../../assets/B6.png'
import Chocolate from '../../assets/B7.png'
import Watch from '../../assets/W1.png'
import Rose from '../../assets/W2.png'
import Bag from '../../assets/W3.png'
import Tumbler from '../../assets/W4.png'
import Candle from '../../assets/W5.png'
import Set from '../../assets/W6.jpeg'
import Vase from '../../assets/W7.png'
import Table from '../../assets/W8.png'
import Metal from '../../assets/W9.png'

// Icons
import { FaHeart, FaPlus } from "react-icons/fa";

const Products = ({ addToCart, toggleWishlist, wishlist, searchQuery }) => {

    const categories = ['All', 'Wedding', 'Birthday', 'Anniversary'];
    const [activeTab, setActiveTab] = useState('Anniversary');

    const products = [
        { id: 1, title: 'Anniversary Cake', price: '₹699', category: 'Anniversary', image: Cake },
        { id: 2, title: 'Anniversary Hamper', price: '₹899', category: 'Anniversary', image: Frame },
        { id: 3, title: 'Flower Bouquet', price: '₹499', category: 'Anniversary', image: Bouquet },
        { id: 4, title: 'Customized Mug', price: '₹399', category: 'Anniversary', image: AnniversaryGift },
        { id: 5, title: 'Plants Tray', price: '₹799', category: 'Anniversary', image: Plants },
        { id: 6, title: 'Personal Glowup Light', price: '₹999', category: 'Anniversary', image: Personal },
        { id: 7, title: 'Personalized Cusion', price: '₹599', category: 'Anniversary', image: Cusion },
        { id: 8, title: 'Chocolate Hamper', price: '₹1999', category: 'Anniversary', image: Choco },
        { id: 9, title: 'Glow LED Lamp', price: '₹899', category: 'Anniversary', image: Lamp },
        { id: 10, title: 'Cake with Bouquet', price: '₹599', category: 'Birthday', image: With },
        { id: 11, title: 'Birthday Hamper', price: '₹799', category: 'Birthday', image: Hamper },
        { id: 12, title: 'Pendant', price: '₹299', category: 'Birthday', image: Pendant },
        { id: 13, title: 'Flower Bouquet', price: '₹299', category: 'Birthday', image: Flower },
        { id: 14, title: 'Teddy Bear', price: '₹399', category: 'Birthday', image: Teddy },
        { id: 15, title: 'Perfume Set', price: '₹799', category: 'Birthday', image: Perfume },
        { id: 16, title: 'Birthday Cake', price: '₹499', category: 'Birthday', image: Bday },
        { id: 17, title: 'Coffee Mug', price: '₹499', category: 'Birthday', image: Mug },
        { id: 18, title: 'Watch Set', price: '₹1300', category: 'Wedding', image: Watch },
        { id: 19, title: 'Rose Bouquet', price: '₹399', category: 'Wedding', image: Rose },
        { id: 20, title: 'Chocolate Bouquet', price: '₹999', category: 'Birthday', image: Chocolate },
        { id: 21, title: 'HandBag', price: '₹799', category: 'Wedding', image: Bag },
        { id: 22, title: 'Tumbler Set', price: '₹1299', category: 'Wedding', image: Tumbler },
        { id: 23, title: 'Silver Candle Set', price: '₹999', category: 'Wedding', image: Candle },
        { id: 24, title: 'Dinner Set', price: '₹2000', category: 'Wedding', image: Set },
        { id: 25, title: 'Flower Vase', price: '₹560', category: 'Wedding', image: Vase },
        { id: 26, title: 'Table Lamp', price: '₹699', category: 'Wedding', image: Table },
        { id: 27, title: 'Metal Sparrow Stand', price: '₹850', category: 'Wedding', image: Metal },
    ];

    // Search filter
    const searchFiltered = searchQuery
        ? products.filter((p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : products;

    const filteredProducts =
        activeTab === 'All'
            ? searchFiltered
            : searchFiltered.filter((p) => p.category === activeTab);

    return (
        <section className='py-10'>
            <div className='max-w-[1400px] mx-auto px-10'>

                <Heading highlight="Our" heading="Products" />

                {/* Tabs */}
                <div className='flex gap-3 justify-center mt-10'>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveTab(category)}
                            className={`px-5 py-2 text-lg rounded-full transition-all duration-300
                                ${activeTab === category
                                    ? 'bg-pink-500 text-white shadow-md'
                                    : 'bg-zinc-100 text-gray-700 hover:bg-pink-100'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10'>
                    {filteredProducts.map(product => {

                        const isWishlisted = wishlist.some((w) => w.id === product.id);

                        return (
                            <div
                                key={product.id}
                                className='border rounded-2xl shadow-sm hover:shadow-md p-5 transition-all duration-300 relative'
                            >
                                <div className="relative">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className='w-full h-60 object-cover rounded-xl mb-4'
                                    />

                                    {/* ❤️ Wishlist */}
                                    <button
                                        onClick={() => toggleWishlist(product)}
                                        className="
                                            absolute top-3 right-3
                                            bg-white p-2 rounded-full shadow-md
                                            hover:bg-pink-100 transition
                                        "
                                    >
                                        <FaHeart
                                            className={isWishlisted ? "text-red-500" : "text-gray-400"}
                                            size={18}
                                        />
                                    </button>

                                    {/* ➕ Add to Cart */}
                                    <button
                                        onClick={() =>
                                            addToCart({
                                                ...product,
                                                price: Number(product.price.replace("₹", "")) // FIXED PRICE
                                            })
                                        }
                                        className="
                                            absolute bottom-3 right-3
                                            bg-white p-2 rounded-full shadow-md
                                            hover:bg-pink-100 transition
                                        "
                                    >
                                        <FaPlus className="text-gray-700" size={18} />
                                    </button>
                                </div>

                                <h3 className='text-xl font-semibold text-gray-800'>{product.title}</h3>
                                <p className='text-pink-500 font-medium mt-1'>{product.price}</p>
                            </div>
                        );
                    })}
                </div>

                <div className='mt-10 text-center text-gray-600'>
                    <p>
                        Currently showing: <span className='font-semibold text-pink-500'>{activeTab}</span> products
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Products;
