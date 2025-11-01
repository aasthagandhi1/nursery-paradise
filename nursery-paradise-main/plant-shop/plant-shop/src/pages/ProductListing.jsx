import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/store';
import { products } from '../data/products';

const ProductListing = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  return (
    <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg shadow p-4 flex flex-col items-center">
          <img src={product.img} alt={product.name} className="w-32 h-32 object-cover mb-2" />
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="text-green-700 font-bold mb-2">${product.price}</p>
          <p className="text-gray-500 text-sm mb-2">{product.category}</p>
          <button
            disabled={!!cart[product.id]}
            onClick={() => dispatch(addToCart(product))}
            className={`px-4 py-2 rounded text-white ${cart[product.id] ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-800'}`}>
            {cart[product.id] ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductListing;
