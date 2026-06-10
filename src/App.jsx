import React from 'react'
import Header from './compo/Header'
import Product from './compo/Product'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './compo/Cart'

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' exact element={<Product />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App