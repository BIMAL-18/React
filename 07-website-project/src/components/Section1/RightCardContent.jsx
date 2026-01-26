import React from 'react'

const RightCardContent = () => {
  return (
    <div className='h-150 overflow-hidden relative w-80   rounded-4xl '>
      <img className='h-full w-full object-cover ' src="https://img.freepik.com/free-photo/side-view-smiley-woman-working-with-laptop-office_23-2148908808.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
      {/* <div className='absolute top-0 left-0 h-full w-full p-10  flex flex-col justify-between bg-amber-300'> This is without image to get image just remove the color part i.e bakground color */}
      <div className='absolute top-0 left-0 h-full w-full p-10  flex flex-col justify-between '>

      <h2 className='bg-white rounded-full h-14 w-14 flex justify-center  font-semibold   items-center'>1</h2>
      <div className='text-white leading-normal mb-5 text-xl'>
       <div> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magnam sed asperiores voluptas aliquam, aut rati</div>one?
      </div>
      <div className='flex justify-between'>
        <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>Satisfied</button>
      <button className='bg-blue-600 text-white font-medium px-3 py-2 rounded-full'><i class="ri-arrow-up-line"></i></button>

      </div>
      </div>
      
    </div>
  )
}

export default RightCardContent
