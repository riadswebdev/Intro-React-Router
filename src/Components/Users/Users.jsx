import React from "react";
import { useLoaderData } from "react-router";
import User2 from "../User2/User2";

const Users = () => {
    const users = useLoaderData();
   

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {users.map((us) => (
        <User2 key={us.id} us={us} />
      ))}
    </div>
  );
};

export default Users;
