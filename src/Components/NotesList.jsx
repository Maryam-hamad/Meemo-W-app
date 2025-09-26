import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import './NotesList.css'

function NotesList() {
  const notes = useSelector(state => state.notes.notes)
  const [selectedNote, setSelectedNote] = useState(null);

  // const handleEdit(
  // )=>{if(selectedNote)&&{

  // }

  return (
    <div className='main-notes-container'>
      <div className="notes-header">
        <h2>My Memos</h2>
      </div>
      <div className="notes-list-container">
        {notes.length === 0 ? (
          <div className="no-memos">No Memos yet.</div>
        ) : (
          <ul>
            {notes.map(note => (
              <li
                key={note.id}
                className="note-item"
                style={{ background: note.bgColor, cursor: 'pointer' }}
                onClick={() => setSelectedNote(note)}
              >
                <div className="note-title">{note.noteTittle}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Modal for full note */}
      {selectedNote && (
        <div className="note-modal-overlay" onClick={() => setSelectedNote(null)}>
          <div className="note-modal-content" onClick={e => e.stopPropagation()}>
            <h3>{selectedNote.noteTittle}</h3>
            <p>{selectedNote.text}</p>
            <div className="note-date">{selectedNote.noteDate}</div>
            <button onClick={() => setSelectedNote(null)}>Close</button>
            <button onClick={handleEdit}>Edit</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default NotesList