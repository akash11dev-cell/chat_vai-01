 'use client'

import { useState } from 'react'
import { ContactData } from './data/contact'
import { ChartAreaIcon, Eye, MessageSquare } from 'lucide-react'
import SearchBar from '../Side_Content/Search_Bar/Search'
import { useRouter } from 'next/navigation'


const ContactsPage = () => {
  const [contactList, setContactList] = useState(ContactData || [])
  const router = useRouter()
  return (
    <div className='mx-2 my-4 w-full'>
      <div className='flex flex-wrap justify-between items-center mb-4 gap-2'>
        <div className='min-w-max'>
          <h1 className='text-lg font-bold'>Contacts</h1>
          <p className='text-sm text-slate-600 font-medium mb-3'>Talk to your Friends</p>
        </div>
        <div className='shrink-0 mr-5'>
          <SearchBar />
        </div>
     </div>
      <div className="flex flex-col items-start gap-2 p-5 overflow-y-auto h-[calc(100vh-180px)] scrollbar-hide">
        {
          Object.keys(contactList).map((key) => {
            return (
              <div className='w-full'>
                <h2 className='font-bold text-lg'>{key}</h2>
                <div className='w-full overflow-hidden'>
                  {
                    contactList[key].map((contact) => {
                      return(
                        <div className='flex flex-col bg-slate-100 p-2 rounded-md gap-2 my-3 w-full h-auto shadow-lg hover:shadow-md hover:bg-white transition-all duration-300 overflow-hidden'>
                          <div className='flex items-center gap-4 w-full min-w-0'>
                            <img src={contact.avatar} alt="avatar" className='w-12 h-12 rounded-full shrink-0' />
                            <div className='flex-1 min-w-0 overflow-hidden'>
                              <h3 className='font-bold text-lg truncate'>{contact.name}</h3>
                              <p className='text-sm text-green-800 mb-1 truncate'>rabin@gmail.com</p>
                              <p className='text-xs text-gray-400 font-medium truncate'>Profession Web designer and developer</p>
                            </div>

                            <div className='flex flex-col shrink-0 gap-2'>
                              <button className='bg-slate-200 p-2 rounded-lg hover:text-green-600 transition-all duration-300 active:scale-95 cursor-pointer'>
                                <MessageSquare onClick={() => router.push('/users/chats')} size={15}/>
                              </button>
                              <button className='bg-slate-200 p-2 rounded-lg hover:text-green-600 transition-all duration-300 active:scale-95 cursor-pointer'>
                                <Eye onClick={() => router.push(`/users/profile/${contact.id}`)} size={15}/>
                              </button>
                            </div>

                           </div>
                        </div>
                       )
                     })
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

export default ContactsPage