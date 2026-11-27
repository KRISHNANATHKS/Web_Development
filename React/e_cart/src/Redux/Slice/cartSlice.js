import { asyncThunkCreator, createSlice } from "@reduxjs/toolkit";


const cartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        addtoCart:(state,action)=>{
            const existingprod=state.find(item=>item.id==action.payload.id)
            if(existingprod){
                existingprod.quantity++
                existingprod.total=existingprod.price*existingprod.quantity
                state[existingprod]
            }
            else{
                state.push({...action.payload,quantity:1,total:action.payload.price})
            }
        },
        increment:(state,action)=>{
              const existingprod=state.find(item=>item.id==action.payload.id)
              existingprod.quantity++
              existingprod.total=existingprod.price*existingprod.quantity
              console.log(existingprod)
        }, 
        decrement:(state,action)=>{
              const existingprod=state.find(item=>item.id==action.payload.id)
              if(existingprod && existingprod.quantity>1){
                existingprod.quantity--
                existingprod.total=existingprod.price*existingprod.quantity
              }
              console.log(existingprod)
        },
        removecart:(state,action)=>{
            return state=state.filter(item=>item.id !== action.payload.id)
        },
        emptycart:(state)=>{
           return state=[]
        }
    }
})
export const{addtoCart,increment,decrement,removecart,emptycart}=cartSlice.actions
export default cartSlice.reducer
