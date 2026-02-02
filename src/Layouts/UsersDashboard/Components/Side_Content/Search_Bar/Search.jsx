'use client'
import React, { useRef, useState } from 'react'
import { Search } from 'lucide-react'
const SearchBar = ({ searchParam = '' }) => {
  const searchRef = useRef(null)
  const [searchInput, setSearchInput] = useState(searchParam ?? '')
  console.log('searchParam', searchParam,searchInput)
  return (
    <div className='relative flex items-center border border-slate-300 px-3 py-3 rounded-lg w-full'>
      <Search size={20} className='text-slate-500'/>
      <input onChange={(e) => setSearchInput(e.target.value) } ref={searchRef} value={searchInput} className=' rounded-md outline-none text-sm mx-4'
        placeholder='Search messages or users'
      />
     
    </div>
  )
}

export default SearchBar