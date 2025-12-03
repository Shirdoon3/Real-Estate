import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isOpen: false,

}

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        HandleModal: (state) => {
            state.isOpen = !state.isOpen
        },

    }
})

export const { HandleModal } = modalSlice.actions
export default modalSlice.reducer

