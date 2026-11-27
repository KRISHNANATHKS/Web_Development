
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../Redux/Slice/productSlice'
import { FaHeart, FaCartShopping } from 'react-icons/fa6'
import { addToWishlist, removeFromWishlist } from '../Redux/Slice/whislistSlice'
import { addtoCart } from '../Redux/Slice/cartSlice'
import {useNavigate} from 'react-router-dom'


   


function Home() {

  const dispatch = useDispatch()
  const navigate=useNavigate()
 
  const { allProducts, loading, error } = useSelector(state => state.products)
  const {wishlist}=useSelector(state=>state.wishlist)
  const cart=useSelector(state=>state.cartreducer)
 
  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  
   //reducer name here in store
  


   const handleWishlist=(product)=>{
    const existingprod=wishlist.find(item=>item.id==product.id)
    if(existingprod){
      alert(" Product already in  wishlist ")
    }
    else{
      dispatch(addToWishlist(product))
      alert("product added to wishList")
    }
  }

  // cart

  const handelCart=(product)=>{
   const existingprod=cart.find(item=>item.id==product.id) 
   if(existingprod){
    dispatch(addtoCart(product))
    alert("product Added Again to cart")
   }
   else{
    dispatch(addtoCart(product))
    alert("product Added")
   }
  }


 

  

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">

      {!loading && <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Explore Products
      </h1>}

      {loading && (
  <div className="flex justify-center items-center py-20">
    <div className="w-14 h-14 border-4 border-cyan-200 border-t-cyan-700 rounded-full animate-spin">
    </div>
  </div>
)}

      {error && <h2 className="text-center text-red-500">{error}</h2>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {allProducts.map((product) => (

          <div
           
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden  border-2 border-transparent hover:border-blue-400"
          >

            {/* Product Image */}
            <div className="relative bg-gray-100 p-4">

              <img
               onClick={()=>navigate(`/view/${product.id}`)}
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-contain cursor-pointer"
              />

              {/* Wishlist */}
              <button 
              onClick={()=>handleWishlist(product)}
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

              <h2
               onClick={()=>navigate(`/view/${product.id}`)}
              className="font-bold text-lg text-gray-800 truncate cursor-pointer">
                {product.title}
              </h2>

              <p className="text-gray-500 text-sm mt-2 h-12 overflow-hidden">
                {product.description}
              </p>

              <p className="text-cyan-700 font-bold text-xl mt-3">
                ${product.price}
              </p>

              {/* Add to Cart */}
              <button onClick={()=>{handelCart(product)}} className="w-full mt-4 flex items-center justify-center gap-2 bg-cyan-700 hover:bg-cyan-800 text-white py-2.5 rounded-lg transition duration-300">
                <FaCartShopping />
                Add to Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Home
