import React from "react";
import { useLoaderData } from "react-router";
import Post from "../Post/Post";

const Posts = () => {
  const posts = useLoaderData();
  console.log(posts);
  return (
    <div>
          <h5>This is Post page </h5>
          <div>
              {
                  posts.map(post=><Post key={post.id} post={post} />)
              }
          </div>
    </div>
  );
};

export default Posts;
