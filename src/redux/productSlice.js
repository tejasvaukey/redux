import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
    const resp = await fetch('https://dummyjson.com/products');
    const data = await resp.json();
    return data.products;
})

const initialState = {
    items: [],
    status: 'undefined',
    error: null,
}

export const productSlice = createSlice({
    name: 'productSlice',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = 'success';
            state.items = action.payload;
        });
    }

})

export default productSlice.reducer;