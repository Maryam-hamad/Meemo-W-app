import {configureStore} from '@reduxjs/toolkit'
import notesReducer from '../../Redux/Slices/notesSlice.jsx'



const store =configureStore({
    reducer :{
        notes:notesReducer
    } 

})
export default store;