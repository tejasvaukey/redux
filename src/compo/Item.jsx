import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../redux/slice";

const Item = ({ item }) => {
    const dispatch = useDispatch();
    const cartCount = useSelector((state) => state.addToCart.items);


    return (
        <div className="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">

            <div className="w-full h-64 overflow-hidden">
                <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
            </div>

            <div className="p-5 flex flex-col flex-1">
                <h1 className="text-xl font-bold text-gray-800 mb-2">
                    {item.title}
                </h1>

                <p className="text-gray-600 mb-2">
                    {item.brand}
                </p>

                <p className="text-2xl font-semibold text-green-600 mb-3">
                    ${item.price}
                </p>

                <p className="text-yellow-500 mb-4">
                    ⭐ {item.rating}
                </p>

                <div className="flex gap-3 mt-auto">
                    {cartCount.find((cartItem) => cartItem.id === item.id) ? (
                        <button
                        className="flex-1 bg-red-500 text-white py-2 rounded-lg "
                        onClick={() => dispatch(removeItem(item.id))}
                        >
                            Remove
                        </button>) : (
                        <button
                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                        onClick={() => dispatch(addItem(item))}
                        >
                            Add
                        </button>)}

                    {/* <button
                        className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                        onClick={() => dispatch(removeItem())}
                    >
                        Remove
                    </button> */}
                </div>
            </div>
        </div>
    );
};

export default Item;