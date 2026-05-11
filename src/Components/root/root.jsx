import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import SideBar from "../SideBar/SideBar";
import Home from "../Home/Home";
import { Outlet } from "react-router";

const root = () => {
  return (
    <div className="w-full max-w-300 mx-auto ">
      <Navbar />
      <div className="flex items-center gap-50">
        <SideBar />
        <Outlet></Outlet>
      </div>
      <Footer />
    </div>
  );
};

export default root;
