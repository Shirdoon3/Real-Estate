import { createSlice } from '@reduxjs/toolkit'
import data from '../assets/houses.json'

const initialState = ({
    houses: data,
    currentHouse: null,

})

const houseSlice = createSlice({
    name: 'house',
    initialState,
    reducers: {
        selectCurrentHouse: (state, action) => {
            state.currentHouse = action.payload
        }
    }
})

export const { selectCurrentHouse } = houseSlice.actions
export default houseSlice.reducer
