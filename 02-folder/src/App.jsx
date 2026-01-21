// import React from 'react'
// import card from './components/card'

// const App = () => {
//   const user = "Isma"
//   return (
//     <div>
//       <div className='card'>
//         {/* <h1>Bimal Kunwar{user}</h1>  By using this {} we can print a variable and function*/ }
      
//         <h1>Bimal Kunwar</h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis deleniti ad sunt.</p>
//       </div>
//       {card()}
//     </div>

//   )
// }

// export default App

import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <Card />
      <Navbar />
      {/* {card()} */}
    </div>
  )
}

export default App
