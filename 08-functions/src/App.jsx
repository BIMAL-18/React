import React from 'react'

const App = () => {

  function btnclicked(){
    console.log("Button is CLicked")
    // return(
    //   <div>

    //   </div>
    // )
  }

  function MouseEnter(){
    console.log("Mouse Entered")
  }
  // function inputChanging(){
  //   console.log("User is typing")
  // }

  //if i want to get value in output instead of user is typing i do this
  function inputChanging(val){
    console.log(val)
  }

  const Pagescrol=(val)=>{
    // console.log("Page is Scrolling")
    if (val>0){

      console.log("Sulta Scrolling",val)
    }else{
      console.log("ultaScrolling",val)
    }
  }
  {/* <div onWheel={Pagescrol}> */}
  return (
    <div onWheel={(elem)=>{

      // console.log(elem.deltaY)
      Pagescrol(elem.deltaY)

    }}>


      {/* <div className='box' onMouseMove={()=>{
        console.log("Bimal is Enjoying")
      }}></div> */}

      <div className='box' onMouseMove={(elem)=>{
        console.log(elem.clientX)
      }}></div>

<div className="page1"></div>
<div className="page2"></div>
<div className="page3"></div>










     {/* <input onClick={ */}
      {/* // instead of using onclick we use onchanged so that on entering the value it give the following output */}

     {/* <input onChange={
      // function inputchanging(){
      //   console.log("Input is giving from the clone ")
      }
     } type="text" placeholder='Enter Your Name Please' />
 */}

{/* <input onChange={function(elem){


  //if we want to call inputchanging function then we call it inside this function in this way

  inputChanging(elem.target.value)

  //elem.target give hamile kaha target gareko xau bhanni kura 

  // console.log(elem.target.value)
  //elem.target.value le chai hamile j type gareko xam tesko value dinxw for example Bimal its give Bimal Value
}} type="text" placeholder='Enter your name please' />


 */}











      {/* <button onMouseEnter={MouseEnter} onClick={btnclicked}>Click Me</button> */}


      {/* we can also directly call the function in this
      <button onClick={function(){
        console.log("Hello Guys")
      }

      }>Click Me</button>

      <br />
      <button onClick={btnclicked}>Explore</button> */}
      {/* Mouse Enter is used when we move the arrow upward the click button it will show mouse Entered// */}
{/* //we dont usr {btnclicked()} because whern we use this then it will already call the function before it CLicked// */}
      
    </div>
  )
}

export default App
//rafc



// var a = document.querySelector('h1')

// function hero(){
//   console.log("Hello guys i am hero")
// }

// a.addEventListener('click',hero)

                  