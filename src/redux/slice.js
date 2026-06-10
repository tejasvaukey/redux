import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')) : [],
}

const addToCart = createSlice({
    name: 'addToCart',
    initialState,
    reducers: {
        addItem: (state, action) => {
            state.items.push(action.payload)
            localStorage.setItem('cart', JSON.stringify(state.items))
        },
        removeItem: (state, action) => {
            const cartData = state.items.filter((item) => item.id !== action.payload);
            state.items = cartData;
            localStorage.setItem('cart', JSON.stringify(state.items))
        },
        clearCart: (state) => {
            state.items = []
        }
    }
})

export const { addItem, removeItem, clearCart } = addToCart.actions
export default addToCart.reducer