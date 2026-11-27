import React from 'react'
import { FaTruckFast, FaCartShopping, FaMagnifyingGlass, FaHeart } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../Redux/Slice/productSlice';
import { useEffect } from 'react';
import { useState } from 'react';

function Header() {
  const dispatch=useDispatch()
   const [wishlistcount,setwishlistcount]=useState(0)
   const [cartcount,setcartcount]=useState(0)
  const {wishlist}=useSelector(state=>state.wishlist)
  const cart=useSelector(state=>state.cartreducer)

   useEffect(() => {
  setwishlistcount(wishlist.length)
  setcartcount(cart.length)
  }, [wishlist,cart])

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between gap-6">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-cyan-700">
            <FaTruckFast className="text-3xl" />
            E_Cart
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl items-center border-transparent bg-gray-100 rounded-full px-4 py-3 focus-within:ring-2 focus-within:ring-blue-700 transition-all duration-300">
            <FaMagnifyingGlass className="text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none px-3 w-full text-sm"
              onChange={e=>{dispatch(searchProduct(e.target.value))}}
            />
          </div>

          {/* Wishlist and Cart */}
          <div className="flex items-center gap-6">

            {/* Wishlist */}
            <Link to="/wishlist" className="relative flex items-center gap-2 text-pink-600 hover:text-pink-800">
              <FaHeart className="text-2xl" />
              <span className="font-semibold hidden sm:block">Wishlist</span>

              <span className="absolute -top-3 -right-3 bg-pink-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
               {wishlistcount}
              </span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative flex items-center gap-2 text-cyan-700 hover:text-cyan-900">
              <FaCartShopping className="text-2xl" />
              <span className="font-semibold hidden sm:block">Cart</span>

              <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartcount}
              </span>
            </Link>

          </div>

        </div>

      </div>
    </header>
  )
}

export default Header