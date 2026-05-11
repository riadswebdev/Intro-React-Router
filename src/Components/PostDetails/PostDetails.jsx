import React from "react";
import { useLoaderData, useNavigate } from "react-router";

const PostDetails = () => {
  const navigate = useNavigate();
    const post = useLoaderData();
    const {title , body}=post
  return (
    <div>
      <h4>Post Detail</h4>
      <div className="border rounded-2xl mb-5 p-4">
        <h4 className="text-2xl mb-3">Body: {body}</h4>
        <p>Title: {title}</p>
       
      </div>
      <button onClick={() => navigate(-1)} className="btn">
        go back{" "}
      </button>
    </div>
  );
};

export default PostDetails;
