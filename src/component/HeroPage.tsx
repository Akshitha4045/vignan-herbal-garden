import React from 'react';
import { useNavigate } from 'react-router-dom';
import data from '../data/dataHomePage.json';

const HeroPage = () => {
  const navigate = useNavigate();

  const handleMoreClick = (titleforRouting: string) => {
    navigate(`/details/${titleforRouting}`);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Card Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center justify-center bg-white border-2 border-gray-300 shadow-lg rounded-md p-4 transition-transform transform hover:scale-105">
            <img src={item.imageSrc} alt={item.title} className="w-full h-40 object-cover rounded-md mb-2" />
            <div className="text-center">
              <h1 className="font-bold text-lg text-orange-600">{item.title}</h1>
              <p className="text-gray-700">{item.Introduction}</p>
            </div>
            <a onClick={() => handleMoreClick(item.titleforRouting)} className="text-blue-600 hover:text-blue-800 cursor-pointer mt-2">More</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroPage;