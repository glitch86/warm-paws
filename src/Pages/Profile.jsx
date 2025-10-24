import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Link } from "react-router";

const Profile = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="">
      <div className="text-center flex flex-col justify-center items-center h-80 w-72 border rounded-lg bg-base-100 mx-auto">
        <h3 className="">User Profile</h3>
        <figure className="py-7">
          <img className="rounded-full mx-auto" src={user?.photoURL} alt="" />
        </figure>
        <div>
          <p>{user?.displayName}</p>
          <p className="text-gray-400 mb-4">{user?.email}</p>
          <button className="btn btn-primary text-white"><Link to='/update'>Update Profile</Link> </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
