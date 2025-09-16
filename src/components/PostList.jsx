import React, { useState } from "react";
import classes from "./PostList.module.css";
import Post from "./Post";
import Modal from "./Modal";
import NewPost from "./NewPost";
const PostList = ({ isPosting, onStopPosting }) => {
  const [posts, setPosts] = useState([]);
  function addPostHandler(postData) {
    setPosts((prevPosts) => [postData, ...prevPosts]);
  }
  return (
    <>
      {isPosting && (
        <Modal onClose={onStopPosting}>
          <NewPost onCancel={onStopPosting} onAddPost={addPostHandler} />
        </Modal>
      )}
      {posts.length > 0 && (
        <ul className={classes.posts}>
          {posts.map((post, index) => (
            <Post key={index} author={post.author} body={post.body} />
          ))}
        </ul>
      )}
      {posts.length === 0 && (
        <div style={{ textAlign: "center", color: "white" }}>
            <h2>No posts found. Maybe add one?</h2>
            <p>Start adding some posts to see them listed here.</p>

        </div>
      )}
    </>
  );
};

export default PostList;
