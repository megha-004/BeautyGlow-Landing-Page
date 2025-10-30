import React from 'react';
import heroImg from '../assets/herobg.jpg';

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4 bg-cover bg-center"
  style={{ backgroundImage: `url(${heroImg})` }}>
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-pink-600">Elegant and Minimal</h1>
      <p className="text-xl md:text-2xl mb-6">Glow Naturally. Feel Beautiful.</p>
      <p className="text-md md:text-lg max-w-xl mb-8">From nourishing skincare to vibrant makeup, find your glow, your way.</p>
      <button className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-700 transition">Shop Now</button>
    </section>
  );
};

export default Hero;
