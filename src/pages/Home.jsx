import React from 'react';
import Hero from '../components/Hero';
import Slider from '../pages/Slider';

import ProductCard from '../components/ProductCard';
import image1 from '../assets/serum.jpg';
import image2 from '../assets/cream.jpg';
import image3 from '../assets/lipstick.jpg';

const products = [
    { id: 1, title: 'Hydrating Serum', price: 329, image: `${image1}` },
    { id: 2, title: 'Nourishing Cream', price: 650, image: `${image2}` },
    { id: 3, title: 'Matte Lipstick', price: 850, image: `${image3}` },
];

const Home = () => {
    return (
        <div>
            <Hero />
            <section className="py-12 px-4 md:px-20 bg-white">
                <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {products.map(product => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </section>
            
            <Slider/>
    </div >
    
  );
};

export default Home;
