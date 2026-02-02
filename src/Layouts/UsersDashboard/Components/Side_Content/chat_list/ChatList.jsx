import React, { useState } from 'react'
import { ContactList } from '../user_lists/data/user'
import { formateTime, formatTimeAgo } from '../utils/format'

const ChatList = () => {
  const [chatUsers,setChatUsers] = useState(ContactList ?? [])
  return (
    <div className='mt-4 w-full overflow-y-auto  h-["600px"]'>
      <h2 className='text-lg m-4 font-medium'>Recent</h2>
      <div className="flex flex-col items-start gap-3">
        {
          chatUsers?.map((user) => {
            return (
              <div className='flex items-center justify-between w-full p-2 rounded-md hover:bg-gray-100 cursor-pointer'>
                <div className='flex items-center gap-2'>
                  <img src={user?.image_url} alt="" className='w-10 h-10 rounded-full' />
                  <div>
                    <p className='text-sm font-medium'>{user?.name}</p>
                    <p className='text-xs text-gray-500 mt-1'>{user?.last_message}</p>
                   </div>
                </div>
                <div className='space-y-2'>
                  <p className='text-xs text-gray-500'>{formatTimeAgo(user?.createdAt)}</p>
                  {
                    user?.unreadMessageCount > 0 && (
                      <span className='text-xs text-red-800 bg-red-600/20 rounded-full size-5 flex items-center justify-center mt-1 ml-auto font-bold'>{user?.unreadMessageCount}</span>
                    )
                  }
                </div>

              </div>
             )
           })
         }
       </div>
    </div>
  )
}

export default ChatList