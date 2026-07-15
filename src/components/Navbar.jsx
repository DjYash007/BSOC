import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const navItems = [
    { name: "HOME", path: "/" },
    { name: "PROJECTS", path: "/projects" },
    { name: "LEADERBOARD", path: "/leaderboard" },
    { name: "ABOUT", path: "/about" },
  ];

  return (
    // items - center // vertially place the elements in the center
    <div className='fixed z-999 w-full px-20 py-8 pb-5 flex justify-between items-center bg-black/50 backdrop-blur-sm'>
      <div className='logo'>
        <Link to="/">
          <svg width="100" height="30" viewBox="0 0 100 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <text x="0" y="24" fontFamily="'Poppins', sans-serif" fontWeight="700" fontSize="28" fill="currentColor" letterSpacing="-0.02em">BSOC</text>
          </svg>
        </Link>
      </div>
      <div className='links flex gap-10'>
        {navItems.map((item, index) => {
          return (
            <Link key={index} to={item.path} className='text-md capitalize'>{item.name}</Link>
          )
        })}
      </div>
    </div>
  )
}

export default Navbar
