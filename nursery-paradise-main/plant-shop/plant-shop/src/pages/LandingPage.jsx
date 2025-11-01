import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-cover bg-center"
         style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6)' }}>
      <h2 className="text-4xl text-white font-bold mb-4">Welcome to GreenLeaf</h2>
      <p className="text-white text-lg mb-6 w-2/3 text-center">
        Discover a wide variety of indoor plants designed to bring life, color, and clean air into your home.
      </p>
      <button onClick={() => navigate('/products')} className="bg-green-600 px-6 py-3 rounded-lg text-white font-semibold hover:bg-green-800">
        Get Started
      </button>
    </div>
  );
};

export default LandingPage;
