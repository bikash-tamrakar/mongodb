import { createSlice } from "@reduxjs/toolkit";


const localtoken=localStorage.getItem("token")



const authSlice=createSlice({
    name:"auth",
    initialState:{
token:localtoken || null
    },

    reducers:{
        loginsuccess:(state,action)=>{
            state.token=action.payload
            localStorage.setItem("token",action.payload)
        },
        logout:(state)=>{
        state.token=null
        localStorage.removeItem("token")
    }
    }

    
})


export const {loginsuccess,logout}=authSlice.actions

export default authSlice.reducer