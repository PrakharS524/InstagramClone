import React from "react";
import { TbCircleDashed } from "react-icons/tb";

const UserDetails = () => {
  return (
    <div className="py-10 w-full">
      <div className="flex items-center">
        <div className="w-[33%]">
          <img
            className="w-32 h-32 rounded-full"
            src="https://cdn.pixabay.com/photo/2023/02/07/16/42/vietnamese-woman-7774554_1280.jpg"
            alt=""
          />
        </div>
        <div className="space-y-5">
          <div className="flex space-x-10 items-center ">
            <p>username</p>
            <button>Edit Profile</button>
            <TbCircleDashed></TbCircleDashed>
          </div>
          <div className="flex space-x-10">
            <div>
              <span className="font-semibold m-2">10</span>
              <span>Followers</span>
            </div>
            <div>
              <span className="font-semibold m-2">1</span>
              <span>Posts</span>
            </div>
            <div>
              <span className="font-semibold m-2">5</span>
              <span>Following</span>
            </div>
          </div>
          <p className="font-semibold">Fill Name</p>
          <p className="font-thin text-sm">Bio</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
