import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { act } from "react";


const localtoken=localStorage.getItem("token")

const base_url="http://localhost:9000/post"


// get all post
export const getallpost=createAsyncThunk(

    "post/getallpost",
    async(_, {rejectWithValue})=>{
        try{


            const res=await fetch(`${base_url}/getallpost`,
                {
                    method:"GET",
                    headers:{
                        "Content-Type":"application/json",
                    },

                }
            )



            const data=await res.json()
// console.log(data)
            if(!res.ok){
                return rejectWithValue(data)
            }


            return data.data
        }
        catch(err){
            return rejectWithValue("faild to fetch allpost")
        }
    }

)

// end of get allpost




// get mypost
export const getmypost=createAsyncThunk(

    "post/getmypost",
    async(_,{rejectWithValue})=>{
        try{
           
const res=await fetch(`${base_url}/getmypost`,{
    method:"GET",
    headers:{
"Authorization":localtoken
    }
})

const data=await res.json()
console.log(data)
if(!res.ok){
    return rejectWithValue(data.message)

}

return data.data
        }

        catch(err){
return rejectWithValue("faild to fetch mydata")
        }
    }

)


// end of get my post




// create post 


export const createpost=createAsyncThunk(
    "post/createpost",
    async(formdata,{rejectWithValue})=>{
        try{
const res=await fetch(`${base_url}/createpost`,{
    method:"POST",
    headers:{
        "Authorization":localtoken
    },
    body:formdata
})
const data=await res.json()
if(!res.ok){
    return rejectWithValue(data.message)
}

return data
        }

        



        catch (err){
return rejectWithValue("faild to create new post")
        }
    }
)
// end of create post










// delete post


export const deletepost=createAsyncThunk(
    "post/deletepost",
    async(id,{rejectWithValue})=>{
        try{
            
const res=await fetch(`${base_url}/${id}`,{
    method:"DELETE",
    headers:{
        "Authorization":localtoken
    }
})
const data=await res.json()
if(!res.ok){
   return rejectWithValue(data.message)
}
return (data)
        }

        catch(err){
            return rejectWithValue("faild to delete post")
        }
    }

)





// end of delete post


// start of update 
export const updatepost=createAsyncThunk(
    "post/updatepost",

async({id,formdata},{rejectWithValue})=>{
    try{

        const res=await fetch(`${base_url}/editpost/${id}`,{
            method:"PUT",
            headers:{
                "Authorization":localtoken
            },
body:formdata
        })
        const data=await res.json()
        if(!res.ok){
            return rejectWithValue(data.message)
        }
      return(data)
    }

    catch(err){
        return rejectWithValue("update failed")
    }
}



)


// end of update 







const Postslice=createSlice({
    name:"post",
    initialState:{
        posts:[],
        loading:false,
        error:null,
        mypost:[]
 
    },
    reducers:{},

    extraReducers:(builder)=>{
        builder
        // get all post
        .addCase(getallpost.pending,(state)=>{
            state.loading=true
        })

        .addCase(getallpost.fulfilled,(state,action)=>{
state.loading=false,
state.posts=action.payload
// console.log(action.payload)
        })

        .addCase(getallpost.rejected,(state,action)=>{
         
       state.loading=false
       state.err=action.payload


        })
        // getmypost
        .addCase(getmypost.pending,(state)=>{
            state.loading=true

        })
.addCase(getmypost.fulfilled,(state,action)=>{
    state.loading=false,
    state.mypost=action.payload
})

.addCase(getmypost.rejected,(state,action)=>{
    state.loading=false
    state.err=action.payload
})

// delete post

.addCase(deletepost.pending,(state)=>{
    state.loading=true
})

.addCase(deletepost.fulfilled,(state,action)=>{
state.loading=false

})

.addCase(deletepost.rejected,(state,action)=>{
    state.loading=false,
    state.err=action.payload
})
// end of delete post


// create post
.addCase(createpost.pending,(state)=>{
    state.loading=true
})

.addCase(createpost.fulfilled,(state,action)=>{
    state.loading=false

})

.addCase(createpost.rejected,(state,action)=>{
    state.loading=false,
    state.err=action.payload
})


// end of create post


// start of update 
.addCase(updatepost.pending,(state)=>{
    state.loading=true
})

.addCase(updatepost.fulfilled,(state,action)=>{
    state.loading=false
})


.addCase(updatepost.rejected,(state,action)=>{
    state.loading=false
    state.err=action.payload
})
// end of update

    }
})


export default Postslice.reducer