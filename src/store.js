import { configureStore } from "@reduxjs/toolkit";
import modalReducer from "./Featurs/modalSlice";
import houseReducer from "./Featurs/houseSlice";


const store = configureStore({
    reducer: {
        modal: modalReducer,
        house: houseReducer,

    }
})

export default store
