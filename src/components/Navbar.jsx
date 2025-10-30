import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white p-4 flex justify-between items-center sticky top-0 ...">
      <h1 className="text-2xl font-bold text-pink-600">BeautyGlow</h1>
      <div className="space-x-4">
        <Link className="hover:text-pink-600" to="/">Home</Link>
        <Link className="hover:text-pink-600" to="/about">About</Link>
        <Link className="hover:text-pink-600" to="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
