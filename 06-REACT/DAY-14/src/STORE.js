import { configureStore } from "@reduxjs/toolkit";
import slice1Reducer from "./slicer1";


//i need to store slice and i just have to match slice and reducer ,rest of it get handled automatically

const stores=configureStore({
    reducer:{

        slice1:slice1Reducer,
        // slice2:slice2Reducer


        //you can just come here and check which slice name has been taken or written already

    }
})


//slice  name :reducer

export default stores;