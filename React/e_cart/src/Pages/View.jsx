import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FaHeart, FaCartShopping } from 'react-icons/fa6'
import { addToWishlist } from '../Redux/Slice/whislistSlice'
import { addtoCart } from '../Redux/Slice/cartSlice'

function View() {

  const { id } = useParams()
  const dispatch=useDispatch()
  const { allProducts } = useSelector(state => state.products)
  const {wishlist}= useSelector(state=>state.wishlist)
  const cart=useSelector(state=>state.cartreducer)

  const product = allProducts.find(item => item.id === Number(id))

  
  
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
      alert("product Added")
     }
     else{
      dispatch(addtoCart(product))
      alert("product Added")
     }
    }

  if (!product) {
    return <h2 className="text-center mt-20 text-xl">Product not found</h2>
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white max-w-4xl w-full rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Product Image */}
        <div className="bg-gray-50 relative flex justify-center items-center p-8">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-80 object-contain"
          />
           <button 
              onClick={()=>{handleWishlist(product)}}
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
        <div className="p-8 flex flex-col justify-center">

          <span className="text-cyan-700 uppercase text-sm font-semibold">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-800 mt-3">
            {product.title}
          </h1>

          <p className="text-gray-500 mt-4 leading-relaxed">
            {product.description}
          </p>

          <h2 className="text-3xl font-bold text-cyan-700 mt-6">
            ${product.price}
          </h2>

          <div className="flex gap-6 mt-5 text-gray-600">
            <p>⭐ {product.rating}</p>
            <p>Stock: {product.stock}</p>
          </div>

          <button
          onClick={()=>{handelCart(product)}}
          className="bg-cyan-700 hover:bg-cyan-800 text-white py-3 rounded-lg mt-8 transition duration-300">
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  )
}

export default View