import React from 'react'
import Sidebar from '../../Components/Sidebar/Sidebar'
import HomePage from '../HomePage/HomePage'
import { Route, Routes } from 'react-router-dom'
import Profile from '../Profile/Profile'
import Login from "../Auth/Login";
import Signup from "../Auth/Signup";
import CreatePost from "../CreatePost/CreatePost";
import PostDetail from "../Post/PostDetail";


const Router = () => {
  return (
    <div>
        <div className='flex'>
            <div className='w-[20%] border border-l-slot-500'>
                <Sidebar/>
            </div>
            <div>
                <Routes className="w-full">
                    <Route path='/' element={<HomePage/>}/>
                    <Route path='/username' element={<Profile/>}/>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/create" element={<CreatePost />} />
                    <Route path="/post/:postId" element={<PostDetail />} />
                </Routes>
            </div>
        </div>
    </div>
  )
}

export default Router