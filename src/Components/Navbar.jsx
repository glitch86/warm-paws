import React from "react";
import { Link, NavLink } from "react-router";
import paw from '../assets/pngwing.com.png';

const Navbar = () => {

    const links = <>
    <NavLink to='/' className="mr-5">Home</NavLink>
    <NavLink to='/services' className="mr-5">Services</NavLink>
    <NavLink to='/profile' className="mr-5">My Profile</NavLink>
    </>

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar  container mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn p-2 btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 z-[999] shadow"
            >
              {links}
            </ul>
          </div>
          <Link to='/'>
            <img className="h-10 mx-auto" src={paw} alt="" />
            <span>Warm<span className="text-pink-600">Paws</span></span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {links}
          </ul>
        </div>
        <div className="navbar-end">
          <Link to="/login" className="btn btn-primary text-black">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
