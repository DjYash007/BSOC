import React from 'react'
import { MoveUpRight } from 'lucide-react';

const Featured = () => {
  return (
    <div className='w-full py-10'>
      <div className='w-full px-10 border-b-2 pb-10 border-zinc-600' >
        <h1 className='text-6xl font-semibold'>Featured Projects</h1>
      </div>

      <div className='cards w-full flex gap-10 mt-10 px-15 py-10 ' >

        <div className='cards w-1/2 h-80 bg-amber-200 rounded-2xl flex justify-center items-center relative'>
          <h1 className='text-6xl text-black font-semibold'>YDO</h1>
          <div className='absolute right-5 top-55 rounded-full bg-black p-7
              cursor-pointer transition-colors duration-200 ease:[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black'> <MoveUpRight size={30} /></div>
        </div>
        <div className='cards w-1/2 h-80 bg-amber-200 rounded-2xl flex justify-center items-center relative'>
          <h1 className='text-6xl text-black font-semibold'>NUDJ</h1>
          <div className='absolute right-5 top-55 rounded-full bg-black p-7
              cursor-pointer transition-colors duration-200 ease:[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black'> <MoveUpRight size={30} /></div>
          <div></div>
        </div>

      </div>

    </div>
  )
}

export default Featured
