import { createSlice ,createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "../../CommonUtils/apiurl";
import {STATUS} from "../../CommonUtils/status";
const user=localStorage.getItem("user");
const initialState={
     UserDetails:user?JSON.parse(user):null,
     UserDetailsStatus:'',
     UserDetailsError:null,
}

const userSlice=createSlice({
    name:"UserDetails",
    initialState,
    reducers:{
        clearUser:(state)=>{
           state.UserDetails=null;
           state.UserDetailsStatus='';
           state.UserDetailsError=null;
           localStorage.removeItem("user");
           localStorage.removeItem("accessToken");
           localStorage.removeItem("refreshToken");
           localStorage.removeItem("token");
       }

    },

    extraReducers:(builder)=>{
       builder
       .addCase(fetchUserDetails.pending,(state)=>{
        state.UserDetailsStatus=STATUS.LOADING
        state.UserDetailsError=null;
       })
       .addCase(fetchUserDetails.fulfilled,(state,action)=>{
        state.UserDetails=action.payload;
        state.UserDetailsStatus=STATUS.SUCCEEDED;
        state.UserDetailsError=null;
        localStorage.setItem("user",JSON.stringify(action.payload));
       })
       .addCase(fetchUserDetails.rejected,(state,action)=>{
        state.UserDetailsStatus=STATUS.FAILED
        state.UserDetailsError=action.payload || action.error.message || 'Unable to log in. Please try again.';
       });
    }  
})


export const fetchUserDetails=createAsyncThunk('user/login',async (userDetails,{rejectWithValue})=>{
    const response= await fetch(`${BASE_URL}/auth/login`,{
        method:"POST",
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify(userDetails)
    });
    const data= await response.json();
    if(!response.ok || !data.id){
        return rejectWithValue(data.message || 'Unable to log in. Check your username and password.');
    }

    return data;
});

export const {clearUser}=userSlice.actions;

export default userSlice.reducer