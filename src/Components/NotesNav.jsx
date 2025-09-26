import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import './NotesNav.css'
import { Link } from 'react-router-dom'

import { Input,Space } from 'antd';
const { Search } = Input;



function NotesNav() {
  
  const onSearch = (value, _e, info) => console.log(info?.source, value);
  
  return (
    <div className="nav-container">

      <div className="logo-container">
      <h2>MEEMO</h2>
    </div>

     <div className="links-container">
            <div className="base-links">
            <Link to ='/'>HOME</Link>
            <Link  to ={'/NotesList'}>MEMOS</Link>
            </div>
          
          <div className="search-note">
            <Link to ={'/SearchNOte'}><Search placeholder="search  memo...." onSearch={onSearch} style={{ width: 300 }} /></Link>

          </div>
          
     </div>
   
    </div>

    
  
  )
}

export default NotesNav