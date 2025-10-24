import React, { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "./FIrebase/sdk";
import toast from "react-hot-toast";

const ForgetPass = () => {
  const { user } = useContext(AuthContext);
  const [email, setEmail] = useState(user?.email || "");

  const handleReset = (e) => {
    e.preventDefault();
    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("Check your email");
        setEmail("");
        window.open("https://mail.google.com", "_blank");
      })
      .catch((err) => toast.error(err.message));
  };
  return (
    <div className="flex flex-col md:flex-row gap-10 justify-around items-center mt-20">
      <div>
        <h1 className="text-7xl font-semibold">Welcome Back</h1>
        <p>Let's get you logged in</p>
      </div>
      <form
        onSubmit={handleReset}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      >
        <label className="label">Email</label>
        <input
          type="email"
          className="input"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <button className="btn btn-neutral mt-4">Reset Password</button>
      </form>
    </div>
  );
};

export default ForgetPass;
