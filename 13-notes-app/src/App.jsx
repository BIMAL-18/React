import React from 'react'

const App = () => {
  return (
    <div className='h-full flex-col gap-5 bg-black text-white'>
      <form className='flex flex-col gap-5 p-10'>
        <div className='flex items-start flex-col'>
          <input 
        className='px-5 py-2 border-2 rounded'
        type="text" 
        placeholder='Enter Notes Heading' />

       <input type="text"
       className='px-5 h-20 py-2 border-2 rounded'
       placeholder='Enter Details' />


       <button className='px-5 py-2 bg-blue-500 text-white rounded'>Add Notes</button>
        </div>
       <img className="w-40 h-40" src="https://png.pngtree.com/element_our/20190603/ourmid/pngtree-sticky-note-cartoon-illustration-image_1430615.jpg" alt="" />
      </form>
    </div>
  )
}

export default App
