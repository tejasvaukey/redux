import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "../redux/productSlice";
import Item from "./Item";

const Product = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);

    const selector = useSelector((state) => state.product.items);

    

    return (
        <div className="container mx-auto p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {selector?.map((item) => (
                    <Item key={item.id} item={item} />
                ))}
            </div>
        </div>

    );
};

export default Product;