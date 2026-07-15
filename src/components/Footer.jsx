import React from 'react'

const Footer = () => {
  return (
    <div className='w-full h-screen p-20 flex gap-5'>
        <div className='w-1/2 h-full flex flex-col justify-between'>
        <div>
            <h1 className='text-7xl mb-5 text-white font-semibold'>CODE -</h1>
            <h1 className='text-7xl mb-5 text-white font-semibold'>COLLABORATE</h1>
        </div>           
        <div>
          <svg width="100" height="30" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text x="0" y="24" font-family="'Poppins', sans-serif" font-weight="700" font-size="28" fill="currentColor" letter-spacing="-0.02em">BSOC</text>
          </svg>
        </div>
        </div>
        <div className='w-1/2 flex flex-col justify-between'>
            <h1 className='font-semibold text-7xl'>CONTRIBUTE</h1>
            <div className='details flex flex-col mt-10 gap-5'>
            <a href="#" className='text-xl'>Discord</a>
            <a href="#" className='text-xl'>Github</a>
            <a href="#" className='text-xl'>Instagram</a>
        </div>
        </div>
        
      
    </div>
  )
}

export default Footer
