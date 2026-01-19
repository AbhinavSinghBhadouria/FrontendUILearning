import React from "react";
import RightCard from "./RightCard";

const RightContent = ({ users = [] }) => {
  return (
    <div id='right' className="h-full w-2/3 mx-10 flex gap-6 px-4 py-6 overflow-x-auto">
      {users.map((user, index) => (
        <RightCard key={index} user={user} index={index+1} />
      ))}
    </div>
  );
};

export default RightContent;
