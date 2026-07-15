import { motion } from 'framer-motion'
import React from 'react'

const Marquee = () => {
  return (
    <div className='w-full h-60 bg-amber-200 flex items-center rounded-3xl'>
      {/* WhiteSpaceNorap brings all the text in a single line  */}
      {/* Overflow Hidden  */}
      <div className='text border-t-2 border-b-2 border-black text-black flex whitespace-nowrap gap-4 overflow-hidden 
        '>
        <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight '>BSOC</motion.h1>
        <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight'>BSOC</motion.h1>
        <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight'>BSOC</motion.h1>
         <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight'>BSOC</motion.h1>
         <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight'>BSOC</motion.h1>
         <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight'>BSOC</motion.h1>
         <motion.h1 
          initial={{x:"0"}}
          animate={{x:"-100%"}}
          transition={{ease:'linear',duration:5,repeat:Infinity}}
         className='text-9xl font-bold tracking-tight'>BSOC</motion.h1>
         
      </div>

    </div>
  )
}

export default Marquee
