import React from 'react'
// import '../style/Header.css'
// import '../header/Header.module.css'
import headerkocolor from './Header.module.css'

function Header() {
  return (
    // <div className='header'>

    // we can use this header for differnet field using this function
    <div className={headerkocolor.header}>
      <h1>This is Header</h1>
      <button>Login</button>
    </div>
  )
}

export default Header
