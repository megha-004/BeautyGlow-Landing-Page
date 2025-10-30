import React from 'react';
import image1 from '../assets/cream.jpg';
import image2 from '../assets/serum.jpg';

const ProductCard = ({ image, title, price }) => {
  return (
    <div className="border rounded-lg p-4 shadow">
      <img src={image} alt={title} className="w-full h-48 object-cover rounded" />
      <h2 className="text-xl font-semibold mt-2">{title}</h2>
      <p className="text-pink-600 font-bold mt-1">{price}</p>
    </div>
  );
};

export default ProductCard;
