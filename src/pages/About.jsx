import React from 'react';
import heroImg from '../assets/herobg.jpg';

const About = () => (
  <div className="h-screen flex flex-col justify-center items-center text-center px-4 bg-cover bg-center"
    style={{ backgroundImage: `url(${heroImg})` }}>
    <h1 className="text-4xl font-bold mb-4">About BeautyGlow</h1>
    <p className="text-lg max-w-xl mx-auto">At BeautyGlow, we believe in enhancing your natural beauty. From skincare to makeup, our products are carefully curated to make you feel confident, radiant, and fabulous every day.</p>
  </div>
);

export default About;
