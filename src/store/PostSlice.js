import { createSlice } from "@reduxjs/toolkit";



const PostSlice = createSlice({
    name:"post",
    initialState:{
        posts:[],
    },
    
    reducers:{
        setposts : (state,action)=>{
            state.posts = action.payload
        }
    }
})

export const {setposts} =PostSlice.actions
export default PostSlice.reducer