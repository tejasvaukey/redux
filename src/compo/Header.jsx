import React from 'react'
import AddToCart from './AddToCart'
import { clearCart } from "../redux/slice";
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Header = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.addToCart.items);
    return (
        <header className="bg-white shadow-md px-15 py-4 h-16">
            <div className="mx-auto flex items-center justify-between">

                <h1 className="text-2xl font-bold text-blue-600">
                    ShopKart
                </h1>

                <nav className="flex items-center gap-8 font-medium text-lg">
                    <Link to="/" className="hover:text-blue-600">Home</Link>
                </nav>

                <div className="flex items-center gap-4">
                    {cartItems.length > 0 && (

                        <button
                            onClick={() => dispatch(clearCart())}
                            className="ml-4 bg-red-600 text-white py-1 px-4 rounded-lg hover:bg-red-700 transition duration-200"
                        >
                            Clear Cart
                        </button>

                    )}
                    <Link to="/cart" className="relative">
                        <AddToCart />
                    </Link>

                </div>

            </div>
        </header>
    )
}

export default Header