// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//   // let a=20;
//   // function changea(){
//   //   console.log(a)
//   //   a++
//   //   console.log(a)

//   // }
//   //shortcut useStateSnippet

//   // const [num,setNum] =useState(0)
//   // const [num,setNum] =useState('Bimal')//from string
//   const [num, setnum] = useState(10)

//   const [username, setusername] = useState('Bimal')

// const [users, setusers] = useState([10,20,30])


//   function changeNum(){
//     // console.log(num)
//     setnum(30)//this change the value from 10 to 30 
//     setusername('Aalu')
//     setusers([40,50,60])
//   }
//   return (

//     <div>
//       <h1>VAlue of an array is {users}</h1>
//       <br />
//       <h1>Value of username is {username}</h1>
//       <br />
//       <h1>Value of num is {num}</h1>
//       {/* <button onClick={changea}>Click</button> */}
//       <button onClick={changeNum}>Click</button>
      
//     </div>
//   )
// }

// export default App

import React from 'react'
import { useState } from 'react'
// const [num, setnum] = useState(0)

const App = () =>  {
  const [num, setnum] = useState(0)
function Increasenum(){
  setnum(num+1)
  
}
function Decreasenum(){
  setnum(num-1)

}

function Jumpby5(){
  setnum(5+num)
}

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={Increasenum}>Increase</button><br />
      <button onClick={Decreasenum}>Decrease</button><br />
      <button onClick={Jumpby5}>JUmpby5</button>
    </div>
  )
}

export default App
