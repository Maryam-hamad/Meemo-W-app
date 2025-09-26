import React,{useState} from 'react'
import {useDispatch} from 'react-redux'
import './AddButton.css'
import { addNote } from '../Redux/Slices/notesSlice'

function AddButton() {
  const [noteDate , setNoteDate]=useState('')
  const [showModal, setShowModal]= useState(false)
  const [noteText, setNoteText]= useState('')
  const [noteTittle, setNoteTittle]= useState('')
  const dispatch= useDispatch()
  
  



 const handleAdd=()=> {
    if (noteText.trim()&& noteDate) {
      dispatch(addNote({ text: noteText, noteDate ,noteTittle }))
      setNoteDate('')
      setNoteTittle('')
      setNoteText('')
      setShowModal(false)

    }
  }

  return (
    <>
      <div className="add-button">

        {!showModal &&(
          <button onClick={() => setShowModal(true)}>+  
        </button>
        )}
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">

            <div className="modal-header">
             <h3>Add New Meemo </h3>

             <input type="text" 
             placeholder='Enter your memo title here...'
             value={noteTittle}
             onChange={(e) => setNoteTittle(e.target.value)}
             />

              <input 
              className='calendar-input'
              id={crypto.randomUUID()}
               type='date'
               value={noteDate}
               onChange={(e => setNoteDate(e.target.value))}/>
               
    

            </div>
            

            <div className="modal-input">
              <textarea 
              id={crypto.randomUUID()}
              type='text'
              placeholder='Enter your memo here...'
              value={noteText}
              onChange={(e => setNoteText(e.target.value))}
              rows={8}
              style={{width:"80%" , fontSize: "1.2rem" , minHeight:"150px" ,resize:"vertical"}}
            />
            </div>

            <div className="modal-buttons">
              <div className="add">
                <button onClick={handleAdd}>Add</button>
              </div>
              
              <div className="cancel">
                <button onClick={()=> setShowModal(false)}>Cancel</button>

              </div>
              
            </div>

          </div>
        </div>
      )}
    </>
  )
}


export default AddButton