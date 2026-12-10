import React from "react";
import { Link } from "react-router-dom";
import styles from "./header.module.css";
import { useUser } from "../context/UserContext";
import UserAvatar from "./UserAvatar";
const Header = () => {
  const { user } = useUser();
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        SkillBridge
      </Link>
      <nav className={styles.nav}>
        <Link to="/find-work">Find Work</Link>
        <Link to="/find-talent">Find Talent</Link>
        <Link to="/how-it-works">How it Works</Link>
      </nav>
      <div className={styles.actions}>
        {user ? (
          <UserAvatar />
        ) : (
          <>
            <Link to="/login" className={styles.buttonModel}>
              Log In
            </Link>
            <Link to="/register" className={styles.button1Model}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
