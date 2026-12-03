
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchuserdata = createAsyncThunk( "usersall/randomuser", async () => {
        const response = await axios.get("https://randomuser.me/api/?results=5")
        return response.data.results
    }
)

const userSlice = createSlice({
    name: "userslice",

    initialState: {
        allusers: [],
        savedusers: [],
        loading: false
    },

    reducers: {
        saveuser: (state, action) => {
            const existing=state.savedusers.find(data=>data.login.uuid===action.payload.login.uuid)
          if(existing){
            alert("user already exist")
          }else{
            alert("user saved")
              state.savedusers.push(action.payload)
          }
        },
        clearusers:(state)=>{
            state.savedusers=[]
            state.allusers=[]
        },
        removeuser:(state,aciton)=>{
            state.savedusers=state.savedusers.filter(data=>data.login.uuid !==aciton.payload)
            alert("user removed successfully")
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchuserdata.pending, (state) => {
                state.loading = true
            })

        builder.addCase(fetchuserdata.fulfilled, (state, action) => {
                state.loading = false
                state.allusers = action.payload
               

            })

           builder.addCase(fetchuserdata.rejected, (state) => {
                state.loading = false
            })
    }
})

export const { saveuser ,clearusers,removeuser } = userSlice.actions
export default userSlice.reducer
