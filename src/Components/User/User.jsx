import React from "react";
import { useLoaderData } from "react-router";
import UserD from "../UserD/UserD";

const User = () => {
  const user = useLoaderData();
 

  return (
    <div className="">
      {user.map((u,ind) => (
        <UserD key={ind} u={u} />
      ))}
    </div>
  );
};

export default User;
