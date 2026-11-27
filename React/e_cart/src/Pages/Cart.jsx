import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa6'
import { decrement, emptycart, increment, removecart } from '../Redux/Slice/cartSlice'
import Swal from "sweetalert2"
import { useNavigate } from 'react-router-dom'

function Cart() {

  const dispatch = useDispatch()
  const cart = useSelector(state => state.cartreducer)

  const grandTotal = cart.reduce((sum, item) => sum + item.total, 0)
  const navigate=useNavigate()

  const checkout=()=>{
    setTimeout(() => {
      Swal.fire({
      title: "Order Placed Thankyou for Purchasing...!",
      icon: "success",
      draggable: true
    });
    navigate('/')
    dispatch(emptycart())
    }, 1000);
  }
  

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        My Shopping Cart
      </h1>

      
      

      {cart.length > 0 ? (

        <>
        <button
      onClick={()=>dispatch(emptycart())}
       className=" text-white  bg-red-500 px-5 py-2  font-semibold rounded-2xl transition duration-300 mb-6 shadow-xl hover:bg-red-600 ">
        Empty Cart
      </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-3">

          {/* Products */}
          

          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-6"
              >

                {/* Product Image */}

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-28 h-28 object-contain bg-gray-100 rounded-lg p-2"
                />

                {/* Product Name and Price */}

                <div className="flex-1 text-center sm:text-left">

                  <h2 className="text-lg font-bold text-gray-800">
                    {item.title}
                  </h2>

                  <p className="text-cyan-700 font-semibold mt-2">
                    ${item.price}
                  </p>

                  {/* Quantity Buttons */}

                  <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">

                    <button
                      onClick={() => dispatch(decrement(item))}
                      className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
                    >
                      <FaMinus />
                    </button>

                    <span className="font-bold text-lg">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => dispatch(increment(item))}
                      className="p-2 bg-cyan-700 hover:bg-cyan-800 text-white rounded-lg"
                    >
                      <FaPlus />
                    </button>

                  </div>

                </div>

                {/* Total Price */}

                <div className="text-center">

                  <p className="text-xl font-bold text-gray-800">
                    ${item.total.toFixed(2)}
                  </p>

                  <button
                    onClick={() => dispatch(removecart(item))}
                    className="flex items-center gap-2 text-red-500 hover:text-red-700 mt-4"
                  >
                    <FaTrash />
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}

          <div className="bg-white rounded-xl shadow-md p-6 h-fit">

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Total Items</span>
              <span>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>

            <div className="flex justify-between mb-5 text-gray-600">
              <span>Subtotal</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <hr className="mb-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Grand Total</span>
              <span className="text-cyan-700">
                ${grandTotal.toFixed(2)}
              </span>
            </div>

            <button
            onClick={()=>{checkout()}}
             className="w-full mt-6 bg-cyan-700 hover:bg-cyan-800 text-white py-3 rounded-lg font-semibold transition duration-300">
              Proceed to Checkout
            </button>

          </div>

        </div>

      </>

      

      ) : (

        /* Empty Cart */

        <div className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-md py-20">

          <img
            src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"
            alt="Empty Cart"
            className="w-40 h-40 object-contain mb-5"
          />

          <h2 className="text-2xl font-bold text-gray-800 mt-2">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-2">
            Looks like you haven't added any products yet.
          </p>

        </div>

      )}

    </div>
  )
}

export default Cart