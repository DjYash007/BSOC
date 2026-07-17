import { motion } from 'framer-motion'
import React from 'react'
import { MoveUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Landingpage = () => {
  const navigate = useNavigate();

  return (
    <div className='w-full min-h-screen pt-1 flex flex-col justify-between'>

      <div className='mt-32 md:mt-40 px-10 md:px-20'>

        <div className='masker'>
          <h1 className='font-bold text-[14vw] md:text-[10vw] tracking-tighter leading-[0.8] uppercase'>BITBYTE</h1>
        </div>

        <div className='masker mt-2 md:mt-4 flex items-end'>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "12vw" }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className='mr-3 md:mr-5 rounded-md h-[10vw] md:h-[7vw] relative bg-amber-200 mb-[1vw]'></motion.div>
          <h1 className='font-bold text-[14vw] md:text-[10vw] tracking-tighter leading-[0.8] uppercase'>SUMMER</h1>
        </div>

        <div className='masker mt-2 md:mt-4'>
          <h1 className='font-bold text-[14vw] md:text-[10vw] tracking-tighter leading-[0.8] uppercase'>OF CODE</h1>
        </div>

      </div>

      <div className='border-t-2 border-zinc-600 mt-20 md:mt-auto mb-10 flex flex-col lg:flex-row justify-between items-start lg:items-center py-5 px-10 md:px-20 gap-8 lg:gap-0'>

        <p className='text-sm md:text-base lg:text-lg font-medium opacity-80 uppercase max-w-sm'>AN OPEN SOURCE PROGRAM FOR STUDENT DEVELOPERS</p>
        <p className='text-sm md:text-base lg:text-lg font-medium opacity-80 uppercase max-w-sm'>FROM FIRST COMMIT TO INDUSTRY EXPERIENCE</p>

        <div className='start'>
          <button onClick={() => { navigate('/submit-pr') }} className='flex gap-2 items-center border-2 px-6 py-3 rounded-full border-zinc-500 text-sm md:text-base font-semibold tracking-wide cursor-pointer transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black'>
            START CONTRIBUTING
            <div className='flex items-center'><MoveUpRight size={20} strokeWidth={3} /></div>
          </button>
        </div>

      </div>
    </div>
  )
}

export default Landingpage
