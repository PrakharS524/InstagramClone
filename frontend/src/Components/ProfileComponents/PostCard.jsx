import React from 'react'
import { AiFillHeart } from 'react-icons/ai'
import { FaComment } from 'react-icons/fa'
import "./PostCard.css"

const PostCard = () => {
  return (
    <div>
        <div className='w-60 h-60'>
            <img className='cursor-pointer' src="https://cdn.pixabay.com/photo/2025/09/28/13/56/impala-9860591_1280.jpg" alt="" />
            <div>
                <div>
                    <AiFillHeart></AiFillHeart><span>10</span>
                </div>
                <div>
                    <FaComment/><span>47</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default PostCard