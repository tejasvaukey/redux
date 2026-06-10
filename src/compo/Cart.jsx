import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, removeItem } from '../redux/slice';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const cartSelector = useSelector((state) => state.addToCart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(cartSelector)
  useEffect(() => {
    setCartItems(cartSelector);
  }, [cartSelector])
  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cartTempItems = cartItems.map(item => {
      return item.id === id ? { ...item, quantity } : item;
    });
    setCartItems(cartTempItems);
  }

  const handleCheckout = () => {
    localStorage.clear();
    dispatch(clearCart());
    navigate("/");
    alert("Checkout successful! Thank you for your purchase.");
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-800">
          Shopping Cart
        </h2>

        <div>
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold">
            Items: {cartItems.length}
          </span>
          {cartItems.length > 0 && (

            <button
              onClick={() => dispatch(clearCart())}
              className="ml-4 bg-red-600 text-white py-1 px-4 rounded-lg hover:bg-red-700 transition duration-200"
            >
              Clear Cart
            </button>

          )}
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-8 text-center">
          <p className="text-gray-500 text-lg">
            Your cart is empty 🛒
          </p>
          <div className="mt-4 flex justify-center gap-5 items-center">
            <h2 className="text-xl font-semibold text-gray-700">
              Add Items to Cart:
            </h2>
            <Link to="/" className="bg-blue-500 text-white py-1 px-4 rounded-lg hover:bg-blue-600 transition duration-200">
              Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-4 flex items-center justify-between hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-20 h-24 object-cover rounded-lg"
                />

                <div>
                  <h3 className="font-semibold text-lg text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-gray-500">
                    {item.brand}
                  </p>
                </div>
                <input
                  type="number"
                  min="1"
                  defaultValue={1}
                  className="border border-gray-400 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner w-20"
                  onChange={(e) => manageQuantity(item.id, e.target.value)}
                />
              </div>

              <div className="text-right flex flex-col items-end gap-3">
                <div>
                  <p className="text-xl font-bold text-green-600">
                    ${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">
                    ⭐ {item.rating}
                  </p>
                </div>
                <button className="bg-red-600 text-white py-1 px-4 rounded-lg hover:bg-red-700 transition duration-200"
                  onClick={() => dispatch(removeItem(item.id))}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div>
            <div className="mt-6 flex items-center justify-between font-bold text-2xl p-4">
              <h2>Total:</h2>
              <p className=" text-green-600">
                ${cartItems.reduce((total, item) => item.quantity ? total + (item.price * item.quantity) : total + item.price, 0).toFixed(2)}
              </p>
            </div>
            <div className="flex justify-end">
              <button className="bg-blue-600 text-white py-2 px-5 rounded-lg hover:bg-blue-700 transition duration-200 shadow-xl"
                onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Cart;