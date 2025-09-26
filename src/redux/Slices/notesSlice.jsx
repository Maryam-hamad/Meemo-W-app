import {createSlice} from '@reduxjs/toolkit'
import {act} from 'react'

function getRandomPastelColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 70%, 85%)`;
}

const notesSlice = createSlice({
  name: "notes",
  initialState:{
    notes:[],
    filter:'all',
    
  },
  reducers: {
    addNote: (state, action) => {
      const{text ,noteDate ,noteTittle} =action.payload;
      state.notes.unshift({ 
         id: crypto.randomUUID(),
         noteTittle,
         text,
         noteDate,
         bgColor: getRandomPastelColor()
         });
    },

    deleteNote: (state, action) => {
      state.notes=state.notes.filter(notes =>
        notes.id !== action.payload)

    },

    editNote:(state,action) =>{
      const {id,text}=action.payload
      const note= state.notes.find(note=>note.id===id)

      if(note){
        note.text=text
      }

    },

    setFilter:(state, action) => {
      state.filter = action.payload;
    }
  }
})

export const {addNote,deleteNote,editNote,setFilter} = notesSlice.actions
export default notesSlice.reducer