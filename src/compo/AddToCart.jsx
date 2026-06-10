import React from 'react'
import { useSelector } from 'react-redux'

const AddToCart = () => {
    const cartSelector = useSelector((state) => state.addToCart.items);

    return (
        <div className="relative cursor-pointer">
            🛒
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartSelector.length}
            </span>
        </div>
    )
}

export default AddToCart;