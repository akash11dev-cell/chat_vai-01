import React from 'react'
import { users } from './data/user'

const UserList = () => {
  console.log(users)
  return (
    <div className='mt-8 w-full'>
      <div className="flex items-center gap-3 relative ">
        {
          users?.map((user, i) => {
            return (
              <div className='max-w-md w-full rounded-t-lg  bg-slate-200 items-center justify-center relative' key={i}>
                <div className=''>
                  <img src={user?.image_url} alt={user?.name} className='w-12 h-12 rounded-full object-contain absolute inset-0 -top-5 left-1/2 -translate-x-1/2' />
                  <span className='w-2 h-2 bg-green-500 rounded-full absolute top-2 right-4 animate-pulse max-sm:hidden'></span>
                 
                </div>
                <div className=''>
                  <p className='text-center mt-8 p-1 text-sm font-medium '>{user?.name}</p>
                </div>
              </div>  
            )
          })
        }
       </div>
    </div>
  )
}

export default UserList