import React from 'react'
import { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  // const [title, settitle] = useState('bimal')

  const submithandler = (e) => {
    e.preventDefault()
    console.log("Form Submited",title)
    settitle('')
  }
  return (
    <div>

      <form onSubmit={(e) => {

        submithandler(e)
      }
      }
      >

        <input type="text" placeholder='Enter Your Name'
        // value={'Bimal'} 
        //we cannopt change the bimal from tghis 
        value={title} 
        onChange={(e)=>{
          // console.log("Changing .............")
          // console.log(e.target.value)
          settitle(e.target.value)
        }}/>
        <button>Submit</button>
      </form>

    </div>
  )
}

export default App
