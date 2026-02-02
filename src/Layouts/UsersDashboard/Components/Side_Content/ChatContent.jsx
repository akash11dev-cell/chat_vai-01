'use client'
import React, { useState } from 'react'
import SearchBar from './Search_Bar/Search'
import UserList from './user_lists/UserList'
import ChatList from './chat_list/ChatList'
import {X } from 'lucide-react'



const ChatContent = () => {
  const [searchUser, setSearchUser] = useState('')
  const [showChat, setShowChat] = useState(false)
 
  
  return (
    <div className='p-3 shadow-xl h-screen flex flex-col gap-3'>
      <div className='flex justify-between items-center'>
        <h2>Chats</h2>
        <X  onClick={() => {
          setShowChat(prev => !prev)
          
        }} className='sm:hidden hover:text-red-500 cursor-pointer'/>
      </div>
      <div className="mt-4">
        <SearchBar searchParam={searchUser} />
        <UserList />
        <ChatList/>
      </div>
    </div>
  )
}

export default ChatContent