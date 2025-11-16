import React from 'react'
import Head from '../../assets/head.png'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section>
        <div className='bg-white-300 min-h-screen max-w-[1400px] mx-auto px-10 flex items-center md:pt-25 pt-35'>
            {/* Hero Content */}
            <div className='flex-1'>
                <span className='bg-red-100 text-black-500 text-lg px-5 py-2 rounded-full'>Provides Best Quality Products</span>
                <h1 className='text-6xl font-bold text-5xl/14'>
                    Curated <span className='text-red-500'>Gifts</span> for Every Occasion
                </h1>
                <p className='text-zinc-600 text-lg max-w-[530px] mt-5 mb-10' >
                    Find the perfect gift for every occasion,beautifully crafted to make every moment special.
                </p>
                <Button content="Shop Now" />
            </div>

            {/* Hero Image */}
            <div className='flex-1'>
                <img src={Head} alt="Hero Image"  />
            </div>
        </div>
    </section>

  )
}

export default Hero
