import React from 'react'

const App = () => {
  // localStorage.clear();
  // sessionStorage.clear();

  //get value using this
  // const uservalue = localStorage.getItem('user')
  // console.log(uservalue)
  // localStorage.clear();


  // const ageget = localStorage.getItem('age')
  // console.log(ageget)

  //remove used for remove items 
  // localStorage.removeItem('user')

  const user={
    username :"Bimal",
    age :13,
    city:"Kathmandu"
  }
  console.log(user)
//we can save this in this manner also 
  localStorage.setItem('user',user)
  //convert string and parse get back to object
  
  
  localStorage.setItem('user',JSON.stringify(user))
// localStorage.setItem('age',18)
  // localStorage.setItem('user','Bimal')
  return (
    <div>
      APP
    </div>
  )
}

export default App
