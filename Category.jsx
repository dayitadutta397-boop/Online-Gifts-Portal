import React from 'react'
import Heading from '../Heading/Heading'
import BirthdayCat from '../../assets/image3.jpeg'
import WeddingCat from '../../assets/image2.jpeg'
import AnniversaryCat from '../../assets/image4.png'

const Category = () => {
  const category = [
    {
      id: 1,
      title: 'Birthday',
      description: 'Explore a wide range of gifts and make every Birthday special',
      image: BirthdayCat
    },
    {
      id: 2,
      title: 'Wedding',
      description: 'Celebrate the newlyweds with joyful curations',
      image: WeddingCat
    },
    {
      id: 3,
      title: 'Anniversary',
      description: 'Celebrate your Love Story with timeless treasures',
      image: AnniversaryCat
    },
  ];

  const renderCards = category.map(card => (
    <div
      key={card.id}
      className="bg-white shadow-md rounded-2xl overflow-hidden text-center p-5 hover:scale-105 transition-transform duration-300"
    >
      <img
        src={card.image}
        alt={card.title}
        className="w-full h-60 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
      <p className="text-gray-600 mb-4">{card.description}</p>
      <a
        href="/Birthday"
        className="bg-gradient-to-b from-red-400 to-red-600 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 transition-all duration-300 inline-block"
      >
        See All
      </a>
    </div>
  ));

  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-10">
        <Heading highlight="Shop" heading="by Category" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {renderCards}
        </div>
      </div>
    </section>
  );
};

export default Category;
