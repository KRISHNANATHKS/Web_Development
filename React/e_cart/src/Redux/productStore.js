
import { configureStore } from "@reduxjs/toolkit"
import productReducer from "./Slice/productSlice"
import wishlistSlice from "./Slice/whislistSlice"
import cartSlice from "./Slice/cartSlice"

const store = configureStore({
  reducer: {
    products: productReducer,
    wishlist: wishlistSlice,
    cartreducer:cartSlice
  }
})

export default store