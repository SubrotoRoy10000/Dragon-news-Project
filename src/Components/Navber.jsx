import React from "react";
import { NavLink } from "react-router";
import user from "../assets/user.png";

const Navber = () => {
  return (
    <div className="flex justify-between items-center ">
      <div></div>

      <div className="flex gap-4">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/career">Career</NavLink>
      </div>

      <div className="flex gap-3 items-center">
        <img src={user} alt="user" className="w-10 h-10" />
        <button className="btn bg-[#403F3F] px-5 text-white">Log in</button>
      </div>
    </div>
  );
};

export default Navber;