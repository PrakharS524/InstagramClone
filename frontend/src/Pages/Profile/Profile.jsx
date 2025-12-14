import React from 'react'
import UserDetails from '../../Components/ProfileComponents/UserDetails'
import UserPost from '../../Components/ProfileComponents/UserPost'

const Profile = () => {
  return (
    <div className='px-20'>
      <div>
        <UserDetails/>
      </div>
      <div>
        <UserPost/>
      </div>
    </div>
  )
}

export default Profile