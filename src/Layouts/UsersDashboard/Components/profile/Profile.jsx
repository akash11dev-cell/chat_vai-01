'use client'
import { Calendar, Edit, Ellipsis, Facebook, Instagram, Map, MapPinIcon, Twitter } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { Dropdown } from './Dropdown'
import ProfileForm from './modal/ProfileForm'


const MyProfile = () => {
 const [isOpen,setIsOpen] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const handleToggleDropdown = (e) => {
    e.stopPropagation()
    setShowDropdown(prev => !prev)
  }
  // update the user profile data
  const onUpdate = (userData, coverPhotoUrl, profileUrl) => {
     console.log(userData, coverPhotoUrl, profileUrl)
  }
  // close the modal
  const onClose = () => {
    setIsOpen(false)
  }
  
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('click', handleOutsideClick)
    }

    return () => {
      document.removeEventListener('click', handleOutsideClick)
    }
  }, [showDropdown])
  return (
    <div className='p-4 flex flex-col max-sm:w-full overflow-hidden'>
      <div className='flex items-center justify-between'>
        <h2 className='text-md font-medium'>My Profile</h2>
        <Ellipsis className='cursor-pointer' onClick={handleToggleDropdown}/>
        {
          showDropdown && <div ref={dropdownRef} className='absolute right-0 top-6 z-10'>
            <Dropdown setShowDropdown={setShowDropdown} setIsOpen={setIsOpen} />
          </div>
        }
      </div>
      <div className='flex flex-col items-center justify-center gap-2 mt-8'>
        <div className="w-3/4 shadow-lg rounded-lg bg-slate-100 relative">
          <div className='w-full group relative'>
            <img  src='/users/Background.png' className='w-full h-full object-cover rounded-t- ' />
            
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 cursor-pointer rounded transition-all duration-700">
              
              <div className='bg-white p-2 rounded-full'>
                <Edit className='w-6 h-6' />
                </div>
            </div>
            

          </div>
          <div className='-mt-4'>
            <img src='https://media-ccu1-1.cdn.whatsapp.net/v/t61.24694-24/516289781_2248294418912672_5167081966270785663_n.jpg?ccb=11-4&oh=01_Q5Aa3gFX6Rmt_uP7gsrw-9kKbDg7WXGwWqaaSWNqjEdAyzYpUw&oe=698DB6AF&_nc_sid=5e03e0&_nc_cat=111' className='w-30 h-30 rounded-full absolute ml-2  left-1/2 -translate-x-1/2 -mt-4 border-4 border-white' />
          </div>
          <div className=' mt-20 p-5'>
            
            <div className="flex items-center gap-2">
              <h2 className='font-bold text-slate-700'>Kazi Rabin</h2>
              <img src='/users/svg.png'/>
            </div>
            <p className='text-sm'>@john_warren</p>
            <p className='text-xs tracking-wide my-3 font-semibold text-slate-500'>🌍 Dreamer | 📚 Learner | 🚀 Doer Exploring life one step at a time. ✨ Staying
              curious. Creating with purpose.</p>
            
            <div className='flex items-center gap-4'>
              <div className="flex items-center gap-2 text-slate-500">
                <MapPinIcon size={17} />
                <p className='text-sm text-slate-600'>Dhaka, Bangladesh</p>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Calendar size={17}  />
                <p className='text-sm'>Joined 4 days ago</p>
              </div>
             </div>
            <hr  className='my-3 border-slate-300'/>
            <div className='flex items-center space-x-10 justify-center'>
               <Facebook/> <Twitter/> <Instagram/>
            </div>
           </div>
        
        </div>
      </div>
      {/* Edit form modal */}
      {
        isOpen && <ProfileForm onClose={onClose} onUpdate={onUpdate}/>
      }
    </div>
  )
}

export default MyProfile