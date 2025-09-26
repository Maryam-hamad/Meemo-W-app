import { useState } from 'react'
import { BrowserRouter ,Routes, Route} from 'react-router-dom'
import './App.css'
import NotesNav from './Components/NotesNav.jsx'
import SearchNote from './Components/SearchNote.jsx'
import NotesList from './Components/NotesList.jsx'
import Home from './Components/Home.jsx'


function App() {
  

  return (
    <div className="main-container">

    <BrowserRouter>
    <NotesNav />
        <Routes>
          <Route path ='/' element ={<Home />}></Route>
          <Route path='/NotesList' element= {<NotesList />} />
          <Route path='/SearchNote' element={<SearchNote />}/>
       </Routes>
    </BrowserRouter>

    </div>
    
      
    
  )
}

export default App
