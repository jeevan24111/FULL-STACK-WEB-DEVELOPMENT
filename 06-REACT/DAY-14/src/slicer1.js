import {createSlice} from "@reduxjs/toolkit";

const reactSlicer=createSlice({
    name:"slice1",              //name of the slice
    initialState:{count:0},    //initial state of count 
    //functions are called reducers
    reducers:{
        Increment:(state)=>{state.count=state.count+1},
        Decrement:(state)=>{state.count=state.count-1},
        Reset:(state)=>{state.count=0}
    }
})

export const {Increment,Decrement,Reset}=reactSlicer.actions;

export default reactSlicer.reducer;
