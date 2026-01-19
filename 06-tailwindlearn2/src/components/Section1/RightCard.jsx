import React from "react";
import { MoveRight } from "lucide-react";

const RightCard = ({user,index}) => {
  return (
    <div className="relative h-full w-80 rounded-3xl overflow-hidden shrink-0">
      
      <img
        src={user.img}
        alt="employee"
        className="h-full w-full object-cover"
      />
       
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
        <h3 className="bg-white text-2xl font-semibold rounded-full h-14 w-14 flex justify-center items-center">{index}</h3>

        <p className="text-sm leading-relaxed mt-auto py-12 text-white">
{user.intro}
        </p>

        <div className="flex items-center gap-20">
          <button className="bg-blue-800 text-white px-4 py-2 rounded-3xl">
            {user.tag}
          </button>

          <button className="bg-blue-800 text-white p-2 rounded-full flex items-center justify-center">
            <MoveRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCard;
