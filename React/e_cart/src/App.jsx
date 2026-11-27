import React from 'react'
import Header from './Components/Header'
import Footer from './Components/Footer'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Wishlist from './Pages/Wishlist'
import View from './Pages/View'
import Cart from "./Pages/Cart"

function App() {
  return (
    <div>
     <Header/>
    <Routes>

    <Route path='' element={<Home/>}/>
    <Route path='/wishlist' element={<Wishlist/>}/>
    <Route path='/view/:id' element={<View/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path='/*' element={<Navigate to={"/"}/>}/>

    </Routes>
     <Footer/>
    </div>
  )
}

export default App
