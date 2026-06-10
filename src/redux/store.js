import { configureStore } from "@reduxjs/toolkit"
import addToCartReducer from './slice'
import productSlice from "./productSlice";

const store = configureStore({
    reducer:{
        addToCart: addToCartReducer,
        product: productSlice,
    }
})

export default store;