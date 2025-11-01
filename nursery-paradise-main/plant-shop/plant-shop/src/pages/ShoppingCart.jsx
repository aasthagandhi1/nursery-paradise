import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, removeItem } from '../redux/store';
import { useNavigate } from 'react-router-dom';

const ShoppingCart = () => {
  const { items, totalQuantity, totalPrice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-4">Your Shopping Cart</h2>
      <p>Total Items: {totalQuantity}</p>
      <p className="mb-4">Total Cost: ${totalPrice.toFixed(2)}</p>

      {Object.values(items).length === 0 ? (
        <p className="text-gray-600 mt-6">Your cart is empty.</p>
      ) : (
        Object.values(items).map((item) => (
          <div key={item.id} className="border rounded-lg p-4 flex justify-between items-center mb-4">
            <div className="flex items-center gap-4">
              <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded" />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p>${item.price}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => dispatch(decrease(item.id))} className="bg-gray-200 px-3 py-1 rounded">-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increase(item.id))} className="bg-gray-200 px-3 py-1 rounded">+</button>
              <button onClick={() => dispatch(removeItem(item.id))} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </div>
          </div>
        ))
      )}

      <div className="flex justify-between mt-6">
        <button onClick={() => navigate('/products')} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800">
          Continue Shopping
        </button>
        <button onClick={() => alert('Checkout Coming Soon!')} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-800">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default ShoppingCart;
