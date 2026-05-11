import React from "react";
import { Link, useLoaderData, useNavigate } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();
  const navigate = useNavigate();
  const { id, name, username, email, phone } = user;
  return (
    <div className="border mb-5 rounded-2xl p-4 text-center">
      <h4>{name}</h4>
      <div className="flex gap-3 justify-center items-center my-5 text-center">
        <h4 className="text-center">Age: {username}</h4>
        <p className="text-center">Phone: {phone}</p>
      </div>
      <p>Email: {email}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default UserDetails;
