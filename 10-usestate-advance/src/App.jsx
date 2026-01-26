import React, { useState } from 'react'

const App = () => {
  // const [num, setnum] = useState(10)
  // const [num, setnum] = useState({user:"Bimal",age:20})
  // console.log(num.user)
  // const [num, setnum] = useState([10,20,30])
  
  const [num, setnum] = useState({user:"Bimal",age:20})


  const btnclick=()=>{
    setnum(prev=>({...prev,age:50}))



      const newNum = [...num]
      newNum.push(99)


      setnum(newNum)
      setnum(prev=>(prev  +1))
      setnum(prev=>(prev  +1))
      setnum(prev=>(prev  +1))
  //   const newNum ={...num}
  //   newNum.user ='Aali'
  //   setnum(newNum)
  // // tHis print the information of the user above kura le 
  //   console.log(newNum)
  //   console.log("Button is clicked")
    // setnum(20)
    // setnum(10)
    // //react doesnt re render yesle maile 2 choti mehenet kin agarau bhanxw kin abhane same value rakhana xw bhani maile kina garam k tyo  bhanerw that is the core concept of thuis 
  }
  return (
    <div>
      <h1>{num.user},{num.age}</h1>

      {/* <h1>{num.user},{num.age}</h1> */}
      {/* <h1>{num.age}</h1> */}
      <button onClick={btnclick}>Click</button>
    </div>
  )
}

export default App
