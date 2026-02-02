'use client'
import React, { useEffect, useRef } from 'react'

export const Dropdown = ({ setShowDropdown,setIsOpen}) => {

  const handleMenuClick = () => {
    setShowDropdown(false)
    setIsOpen(true)
  }

  return (
    <div className='max-sm:w-full w-48 h-auto bg-white rounded-md shadow-md flex flex-col items-start p-3'>
      <div className='divide-slate-50 divide-y-2 w-full h-auto'>
        <button onClick={handleMenuClick} className='w-full text-left hover:bg-slate-100 rounded-md font-semibold p-2 cursor-pointer'>Edit</button>
        <button onClick={handleMenuClick} className='w-full text-left hover:bg-slate-100 rounded-md font-semibold p-2 cursor-pointer'>Action</button>
        <button onClick={handleMenuClick} className='w-full text-left hover:bg-slate-700 font-semibold p-2 cursor-pointer border-t border-slate-200 bg-slate-600 text-white rounded-md mt-3'>Another Action</button>
     </div>
    </div>
  )
}
