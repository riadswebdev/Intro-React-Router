import React from "react";
import { Link } from "react-router";

const User2 = ({ us }) => {
  const {id, name, username, email, phone } = us;
  return (
    <div className="border mb-5 rounded-2xl p-4 text-center">
      <h4>{name}</h4>
      <div className="flex gap-3 justify-center items-center my-5 text-center">
        <h4 className="text-center">Age: {username}</h4>
        <p className="text-center">Phone: {phone}</p>
      </div>
      <p>Email: {email}</p>
      <Link to={`/users/${id}`}>User Details</Link>
    </div>
  );
};

export default User2;
