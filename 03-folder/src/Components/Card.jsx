import React from 'react'

const Card = (props) => {
    console.log(props)
    console.log(props.user)
    //we use age = {13} because number are written in this manner and string are written using comments ""
  return (
      <div className="card">
        <img src={props.img} alt="" />
        <br />
        
        <br/>
        {/* Bimal Kunwar */}
        {props.user} {props.lastname}

      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae, mollitia!</p>
      <button>Login</button>
    </div>
  )
}

//by using props.user we can print two name of the from the same function

export default Card
