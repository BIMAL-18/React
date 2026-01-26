import React from 'react'
import Leftcontent from './Leftcontent'
import RightContent from './RightContent'
const Page1component = () => {
  return (
    <div className='h-full  w-2/3  flex mr-auto flex-nowrap gap-10 px-18 '>
      <Leftcontent />
      <RightContent />
      <RightContent />
      <RightContent />  
    </div>
//sa
  )
}

export default Page1component
