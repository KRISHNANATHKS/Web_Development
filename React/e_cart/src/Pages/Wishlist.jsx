import React from 'react'
import { FaCartShopping, FaHeart } from 'react-icons/fa6'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishlist } from '../Redux/Slice/whislistSlice'
import { addtoCart } from '../Redux/Slice/cartSlice'

function Wishlist() {

  const dispatch=useDispatch()
  const {wishlist}=useSelector(state=>state.wishlist) //reducer name in store

  const handelCart=(product)=>{
    dispatch(addtoCart(product))
    dispatch(removeFromWishlist(product.id))
    alert("Product added to cart")
  }

  return (

    <div className="max-w-7xl mx-auto px-6 py-8">

      
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        My Wish List
      </h1>
       {wishlist.length>0?(
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
                {wishlist.map((product) => (
        
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
                  >
        
                    {/* Product Image */}
                    <div className="relative bg-gray-100 p-4">
        
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="w-full h-48 object-contain"
                      />
        
                      {/* Wishlist */}
                      <button 
                      onClick={()=>{dispatch(removeFromWishlist(product.id))}}
                      className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">
                        <FaHeart
                          className={`text-xl  ${
                            wishlist.some(item => item.id === product.id)
                              ? "text-red-500"
                              : "text-gray-400 hover:text-red-500 transition"
                          }`}
                        />
                      </button>
        
                    </div>
        
                    {/* Product Details */}
                    <div className="p-4">
        
                      <h2 className="font-bold text-lg text-gray-800 truncate">
                        {product.title}
                      </h2>
        
                      <p className="text-gray-500 text-sm mt-2 h-12 overflow-hidden">
                        {product.description}
                      </p>
        
                      <p className="text-cyan-700 font-bold text-xl mt-3">
                        ${product.price}
                      </p>
        
                      {/* Add to Cart */}
                      <button
                       onClick={()=>{handelCart(product)}}
                       className="w-full mt-4 flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white py-2.5 rounded-lg transition duration-300">
                        <FaCartShopping />
                        Add to Cart
                      </button>
        
                    </div>
        
                  </div>
        
                ))}
        
              </div>
       ):(

       <div className="flex flex-col items-center justify-center py-20 shadow-md rounded-2xl">

          <img
            src={"https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif"||"https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif"}
            alt="Empty Wishlist"
            className="w-64 h-52 object-contain rounded-xl"
          />

          <h2 className="text-2xl font-bold text-purple-700 text-center mt-4">
            Your Wishlist is Empty!
          </h2>

          <p className="text-gray-500 text-center mt-2">
            Looks like you haven't added anything to your wishlist yet.
          </p>

        </div>
       )

       }
    </div>
  )
}

export default Wishlist
