import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-hot-toast";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./FIrebase/sdk";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";

const LoginPage = () => {
  const { user, setUser, signInWithGoogleFunc } = useContext(AuthContext);
  const [showPass, setShowPass] = useState(false);

  console.log(user);

  const location = useLocation();
  const from = location.state || "/";
  const navigate = useNavigate();

  // email sign in

  const handleSignin = (e) => {
    e.preventDefault();
    const email = e.target.email?.value;
    const password = e.target.password?.value;
    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        // console.log(res);
        setUser(res.user);
        toast.success("Signin successful");
        navigate(from);
      })
      .catch((e) => {
        // console.log(e);
        toast.error(e.message);
      });
  };

  // google sign in
  const handleGoogleSignin = () => {
    signInWithGoogleFunc()
      .then((res) => {
        setUser(res.user);
        navigate(from);
        toast.success("Login Successful.");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="flex flex-col md:flex-row gap-10 justify-around items-center mt-20">
      <div>
        <h1 className="text-7xl font-semibold">Welcome Back</h1>
        <p>Let's get you logged in</p>
      </div>
      <form
        onSubmit={handleSignin}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      >
        <label className="label">Email</label>
        <input
          type="email"
          className="input"
          name="email"
          placeholder="Email"
        />

        <div className="relative">
          <label className="label">Password</label>
          <input
            type={showPass ? "text" : "password"}
            className="input"
            name="password"
            placeholder="Password"
          />
          <span
            onClick={() => setShowPass(!showPass)}
            className="absolute right-2 top-9 cursor-pointer z-50"
          >
            {showPass ? <FaEye /> : <IoEyeOff />}
          </span>
        </div>

        <span className="hover:underline cursor-pointer">
          <Link to="/reset">Forget Password</Link>{" "}
        </span>

        <button className="btn btn-neutral mt-4">Login</button>
        <div className="divider">OR</div>
        <button
          type="button"
          onClick={handleGoogleSignin}
          className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer my-2"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>
        <p className="text-center text-sm text-black mt-3">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-black hover:text-white hover:bg-black  underline"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
