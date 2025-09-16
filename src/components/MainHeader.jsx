import React from "react";
import classes from "./MainHeader.module.css";
import { MdMessage, MdPostAdd } from "react-icons/md";

const MainHeader = ({onCreatePost}) => {
  return (
    <header className={classes.header}>
      <h1 className={classes.logo}>
        <MdMessage />
        React Poster
      </h1>
      <p>
        <button className={classes.button} onClick={onCreatePost}>
          <MdPostAdd /> New Post
        </button>
      </p>
    </header>
  );
};

export default MainHeader;
