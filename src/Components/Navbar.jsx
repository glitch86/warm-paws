import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import paw from "../assets/pngwing.com.png";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { user, setUser, signoutUser, loading } = useContext(AuthContext);
  const links = (
    <>
      <NavLink to="/" className="mr-5">
        Home
      </NavLink>
      <NavLink to="/services" className="mr-5">
        Services
      </NavLink>
      <NavLink to="/profile" className={`mr-5  ${user ? "block" : "hidden"}`}>
        My Profile
      </NavLink>
    </>
  );

  const handleSignout = () => {
    signoutUser()
      .then(() => {
        toast.success("Signout successful");
        setUser(null);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar  container mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn p-2 btn-ghost lg:hidden"
            >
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
          <Link to="/">
            <img className="h-10 mx-auto" src={paw} alt="" />
            <span>
              Warm<span className="text-pink-600">Paws</span>
            </span>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          {loading ? (
            <h1> loading.... </h1>
          ) : (
            <div>
              {user ? (
                <div className=" text-center space-y-3 flex items-center gap-2">
                  <div
                    className="tooltip tooltip-bottom"
                    data-tip={user?.displayName}
                  >
                    <img
                      src={user?.photoURL || "https://via.placeholder.com/88"}
                      className="h-10 w-10 rounded-full mx-auto"
                      alt=""
                    />
                    {console.log(user.photoURL)}
                  </div>

                  <div>
                    <button
                      className="bg-primary text-white px-4 py-2 rounded-md font-semibold cursor-pointer"
                      onClick={handleSignout}
                    >
                      <Link to="/login">Log Out</Link>
                    </button>
                  </div>
                </div>
              ) : (
                <button className="bg-primary text-white px-4 py-2 rounded-md font-semibold cursor-pointer">
                  <Link to="/login">Login</Link>
                </button>
              )}{" "}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
