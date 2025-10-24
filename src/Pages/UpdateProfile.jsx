import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-hot-toast";
import { updateProfile } from "firebase/auth";
import { auth } from "./FIrebase/sdk";

const UpdateProfile = () => {
  const [displayName, setDisplayName] = useState("");
  const [photoURL, setPhotoUrl] = useState("");
  const { user } = useContext(AuthContext);

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!user) {  
      return toast.error("Log In to update your profile.");
    }

    updateProfile(auth.currentUser, {
      displayName: displayName || auth.currentUser.displayName,
      photoURL: photoURL|| auth.currentUser.photoURL,
    })
      .then(() => {
        toast.success("Proflie Update");
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.message);
      });
  };
  return (
    <div className="flex flex-col md:flex-row gap-10 justify-around items-center mt-28">
      <div>
        <h1 className="text-7xl font-semibold my-3">Update Profile</h1>
        <p>Update Your Profile</p>
      </div>
      <form
        onSubmit={handleUpdate}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      >
        <label className="label">Name</label>
        <input
          type="text"
          className="input"
          name="name"
          placeholder="Name"
          onChange={(e) => setDisplayName(e.target.value)}
        />

        <label className="label">Profile URL</label>
        <input
          type="url"
          className="input"
          name="url"
          placeholder="Photo URL"
          onChange={(e) => setPhotoUrl(e.target.value)}
        />

        <button className="btn btn-neutral mt-4"> Update </button>
      </form>
    </div>
  );
};

export default UpdateProfile;
