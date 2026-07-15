import React from 'react'

const Cards = () => {
  return (
    <div className='w-full h-140 flex gap-5 px-10'>
        <div className='cardcontainer w-1/2'>
            <div className='card w-full h-100 bg-amber-200 relative rounded-3xl flex items-center justify-center'>
                <h1 className='text-7xl text-black'></h1>
                <button className='absolute bg-black left-10 bottom-10 rounded-full px-5 py-1'>&copy;</button>
            </div>

        </div>
        <div className='cardcontainer w-1/2 h-100 flex gap-4'>
        <div className='w-1/2 h-full bg-amber-200 rounded-3xl'>
            
        </div>
        <div className='w-1/2 h-full bg-amber-200 rounded-3xl'>
            <button></button>
        </div>

        </div>
      
    </div>
  )
}

export default Cards
