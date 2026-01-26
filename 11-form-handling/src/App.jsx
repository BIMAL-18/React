import React from 'react'

const App = () => {

  const submithandler=(e)=>{

//This remove default behaviour of a form that the form subn=mitted come for a certain timedfrkkg
    e.preventDefault()
    console.log("Form Submited")
  }
  return (
    <div>
      App
      <form  onSubmit={(e)=>{

        submithandler(e)
      } 
      }
      >
        
        <input type="text" placeholder='Enter Your Name'/>
        <button>Submit</button>
      </form>
      
    </div>
  )
}

export default App
