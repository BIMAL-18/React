import React from 'react'
import Card from './Components/Card'

const App = () => {
  return (
    
    <div className='parent'>
      <Card user='Bimal' age ={21} lastname="kunwar" img = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScN92mR0aK2rkxdbUNAtv-sxSPZ-LTEgzOwg&s"/>
      <Card user='Abish' age ={23} lastname="Pokharel" img = "https://t3.ftcdn.net/jpg/07/42/45/96/360_F_742459622_0oZNXLcUymp6BYRgvmRLuNvanbzIuXa9.jpg"/>


    </div>
    

  )
}
//by using props.user we can print two name of the from the same function
//in above example one print Bimal and another function call print Abish 

export default App


//rfac