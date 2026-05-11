import React from "react";
import { Link } from "react-router";

const Post = ({ post }) => {
  const { id, title, body } = post;
  return (
    <div className="border rounded-2xl mb-5 p-4">
      <h4 className="text-2xl mb-3">Body: {body}</h4>
      <p>Title: {title}</p>
      <Link to={`/post/${id}`}>
        <button className="btn mx-auto flex mt-3 justify-center">
          Show Details
        </button>
      </Link>
    </div>
  );
};

export default Post;
