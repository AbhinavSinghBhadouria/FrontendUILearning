import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <div className='py-10 flex items-center justify-between h-[90vh] bg-gray-900'>
        <LeftContent />
        <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content