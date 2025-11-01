import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Header = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  return (
    <header className="flex justify-between items-center p-4 bg-green-700 text-white shadow-md">
      <h1 className="text-2xl font-bold">🌿 GreenLeaf Plant Shop</h1>
      <nav className="flex gap-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/products" className="hover:underline">Shop</Link>
        <Link to="/cart" className="hover:underline">🛒 ({totalQuantity})</Link>
      </nav>
    </header>
  );
};

export default Header;
