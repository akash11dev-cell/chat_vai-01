import { validateForm } from '@/validate'
import { Camera, Upload, User } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const ProfileForm = ({user,onUpdate,onClose}) => {
  const [profileData, setProfileData] = useState({
    name: '',
    bio: '',
    location:''
  })
  const [error,setError] = useState(null)
  const [coverPhoto, setCoverPhoto] = useState(null)
  const [profilePhoto, setProfilePhoto] = useState(null)
  const [profilePreview, setProfilePreview] = useState(null)
  const [coverPreview, setCoverPreview] = useState(null)
  const [isValid,setIsValid] = useState(false)
  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault()
    const validate = validateForm(name, bio, location)
    console.log(validate)
    if (Object.keys(validate).length > 0) {
      setError(prev => ({
        ...prev,
        validate
      }))
    } 
   // onUpdate(profileData, coverPhoto, profilePhoto)
  }
  const handleChange = e => {
    setProfileData(prev => (
      {
        ...prev,
        [e.target.name]:e.target.value
       }
     ))
  }

  // upload profile image
  const handleProfileChange = (e) => {
    console.log('clicked')
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError(prev => ({
          ...prev,
          profile: 'Please upload an image file'
        }))
        return
      }
      setProfilePhoto(file)
      const previewUrl = URL.createObjectURL(file)
      setProfilePreview(previewUrl)
    }
  }

  // upload cover image
  const handleCoverChange = (e) => {
    console.log('clicked')
    const file = e.target.files[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError(prev => ({
          ...prev,
          cover: 'Please upload an image file'
        }))
        return
      }
      setCoverPhoto(file)
      const previewUrl = URL.createObjectURL(file)
      setCoverPreview(previewUrl)
    }
  }

  // if user then update the user value
  // useEffect(() => {
  //   if (user) {
  //      setProfileData({
  //       name: user.name,
  //       bio: user.bio,
  //       location: user.location
  //      })
  //    }
  // }, [user])
  

  // destructed the state data
  const { name, bio, location } = profileData
  console.log(error)
  return (
    <div className='fixed top-0 left-0 w-full h-screen  bg-black flex items-center justify-center z-100 px-4 md:px-12 '>
      <div className="bg-white shadow-xl md:w-lg xl:w-['500px'] w-full rounded-lg md:p-10 p-5">
        <h4 className='text-lg font-bold mb-3'>Edit Profile</h4>
        {
          (profilePreview || user?.profile) && <div className='p-2'>
            <h2 className='text-sm  mb-2 text-slate-500'>Profile Picture</h2>
            <img src={profilePreview || user?.profile} alt="" className='w-30 h-30 object-cover rounded-full' />
          </div>
        }
        {
          (coverPreview || user?.cover) && <div className='p-2'>
            <h2>Cover Photo</h2>
            <img src={coverPreview || user?.cover} alt="" className='w-full h-40 object-cover rounded-t-lg' />
          </div>
        }
        {error?.profile && <p className="text-red-500 ml-2 my-2">{error.profile}</p>}
        {error?.cover && <p className="text-red-500 ml-2 my-2">{error.cover}</p>}
       
        {/* form start */}
        <form onSubmit={handleSubmit} className='flex flex-col space-y-4'>
          <div className="flex items-center gap-2">
            <div className='cursor-pointer'>
              <label htmlFor="profile" className='bg-slate-200 p-2 rounded' >
                 
                <button type='button' title='upload profile photo' className='hover:text-green-500 active:scale-95'>
                  <User/>
                 </button>
              </label>
              <input type="file" id='profile' onChange={handleProfileChange} className='hidden' />
            </div>
            <div className='cursor-pointer'>
              <label htmlFor="cover" className='bg-slate-200 p-2 rounded' >
                <button type='button' title='upload cover' className='hover:text-green-500 '>
                  <Camera/>
                </button>
                
              </label>
                <input type="file" id='cover' onChange={handleCoverChange} className='hidden' />
             
             </div>
            </div>



          <div>
            <input className='w-full px-4 py-2 border rounded-lg border-slate-200 focus:ring-1 focus:ring-green-500 outline-none bg-white ' placeholder='Name' onChange={handleChange} name='name' value={user?.name ?? name} />
            
              { error?.validate?.name && <p className="text-red-500 ml-2 my-2">{error?.validate?.name}</p> }
            
          </div>
         
          <input className='w-full px-4 py-2 border rounded-lg border-slate-200 focus:ring-1 focus:ring-green-500 outline-none bg-white ' placeholder='bio' onChange={handleChange} name='bio' value={user?.bio ?? bio} />
          {error?.validate?.bio && <p className="text-red-500 ml-2 my-2">{error?.validate?.bio}</p>}
          <input className='w-full px-4 py-2 border rounded-lg border-slate-200 focus:ring-1 focus:ring-green-500 outline-none bg-white ' placeholder='Location' onChange={handleChange} name='location' value={user?.location ?? location} />
          {error?.validate?.location && <p className="text-red-500 ml-2 my-2">{error?.validate?.location}</p>}


          <div className='flex justify-end space-x-2'>
            <button onClick={handleSubmit} className='px-4 py-2 bg-green-500 text-white rounded-lg'>Save</button>
            <button className='px-4 py-2 bg-red-500 text-white rounded-lg' onClick={onClose}>Cancel</button>
          
           </div>
        </form>
         
      </div>
    </div>
  )
}

export default ProfileForm