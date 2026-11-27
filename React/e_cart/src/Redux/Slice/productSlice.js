
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"

import axios from "axios"

export const fetchProducts=createAsyncThunk('fetchProucts/products',async()=>{
    const result=await axios.get('https://dummyjson.com/products')
    console.log(result)
    localStorage.setItem("allProducts",JSON.stringify(result.data.products))
    return result.data.products
})

const productSlice= createSlice({
    name:"products",
    initialState:{
        allProducts:[],
        allProductsdummy:[],
        loading:false,
        error:""
    },
    reducers:{
        searchProduct:(state,action)=>{
            state.allProducts=state.allProductsdummy.filter(item=>
                item.title.toLowerCase().includes(action.payload.toLowerCase())
            )
        }

    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.allProducts=action.payload
            state.allProductsdummy=action.payload
            state.loading=false
            state.error=""
        }),
        builder.addCase(fetchProducts.pending,(state,action)=>{
            state.allProducts=[]
            state.loading=true
            state.error=""
        }),
        builder.addCase(fetchProducts.rejected,(state,action)=>{
            state.allProducts=[]
            state.loading=false
            state.error="API Failed"
        })
    }
})
export const{searchProduct}=productSlice.actions
export default productSlice.reducer