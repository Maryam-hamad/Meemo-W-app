import React from 'react'
import './Home.css'
import AddButton from './addButton'

function Home() {
  
  return (
    <div className="home-container">
      <div className="para">
        <h1>Welcome to Meemo....</h1>
        <br />
      <p>Your personal note-taking app.
        <br/> 
        Capture your thoughts, ideas, and important information all in one place.
        <br />
         Start creating your first memo now!</p>
      </div>
      
    <AddButton />
    </div>
  )
}

export default Home