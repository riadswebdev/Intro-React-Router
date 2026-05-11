import React from "react";
import { Link, NavLink } from "react-router";
import './Nav.css'

const Navbar = () => {
  return (
    <div className="mb-25">
      <h3 className="text-center mb-5">This is Header</h3>
      <nav className="flex gap-3.5 justify-center ">
        <NavLink  to="/">Home</NavLink>
        <NavLink to="/mobile">Mobile</NavLink>
        <NavLink to="/laptop">Laptops</NavLink>
        <NavLink to="/user">User</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/posts">Posts</NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
