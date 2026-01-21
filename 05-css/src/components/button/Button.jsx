import React from 'react'
// import '..//Button.css'
//we can import by this
// import '../button/Button.css'

//but also we can import this in this mannner
import buttoncolor from './Button.module.css'

function Button() {
  return (
    // <div className='btn'>
    <div className={buttoncolor.btn}>
      This is Button
    </div>
  )
}

export default Button
