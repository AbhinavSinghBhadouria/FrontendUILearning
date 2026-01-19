import React from 'react'
import {MoveUpRight} from 'lucide-react'
const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/4  mx-6 p-5 text-white'>
        <div className='mb-5 text-5xl '>
          <h3 className='font-bold leading-snug'>Prospective <br/> <span className='text-gray-500'>Customer</span> <br/> Segmentation</h3>  <br/>
         <p className='text-xl text-shadow-violet-50'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Perspiciatis necessitatibus nostrum dolor. Accusamus molestiae similique doloribus perferendis architecto culpa id.</p>       

        </div>
         <div className='text-8xl'>
            <MoveUpRight />
        </div>
    </div>
  )
}

export default LeftContent