import React from "react";
import {useState} from "react"

const Card = () => {

    const [isFollow,setIsFollow] = useState(false)
    const [followers, setFollowers] = useState(3000)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[350px] bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Cover */}
        <div className="h-28 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500"></div>

        {/* Profile Section */}
        <div className="relative px-6 pb-6">
          {/* Profile Image */}
          <div className="absolute -top-14 left-1/2 -translate-x-1/2">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="w-28 h-28 rounded-full border-4 border-white object-cover"
            />
          </div>

          <div className="mt-16 text-center">
            <h2 className="text-xl font-bold text-gray-800">
              John Doe
            </h2>
            <p className="text-gray-500">@johndoe</p>

            <p className="mt-3 text-sm text-gray-600">
              📸 Photographer | ✈️ Traveler | ☕ Coffee Lover
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-around mt-6 border-y py-4">
            <div className="text-center">
              <h3 className="font-bold text-lg">245</h3>
              <p className="text-sm text-gray-500">Posts</p>
            </div>

            <div className="text-center">
              <h3 className="font-bold text-lg">{followers}</h3>
              <p className="text-sm text-gray-500">Followers</p>
            </div>

            <div className="text-center">
              <h3 className="font-bold text-lg">540</h3>
              <p className="text-sm text-gray-500">Following</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-5">
            <button onClick={()=>{
                setIsFollow(!isFollow)
                if(isFollow){
                    setFollowers((prev)=>{prev+1})
                }else{
                    setFollowers((prev)=>{prev-1})
                }
            }} className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-medium transition">
              {isFollow?"UnFollow":"Follow"}
            </button>

            <button className="flex-1 border border-gray-300 hover:bg-gray-100 py-2 rounded-lg font-medium transition">
              Message
            </button>
          </div>

          {/* Gallery Preview */}
          <div className="grid grid-cols-3 gap-2 mt-6">
            <img
              src="https://picsum.photos/200?random=1"
              alt=""
              className="rounded-lg h-24 w-full object-cover"
            />
            <img
              src="https://picsum.photos/200?random=2"
              alt=""
              className="rounded-lg h-24 w-full object-cover"
            />
            <img
              src="https://picsum.photos/200?random=3"
              alt=""
              className="rounded-lg h-24 w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;