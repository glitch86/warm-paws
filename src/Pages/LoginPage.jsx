import React from "react";
import { Link } from "react-router";

const LoginPage = () => {
  return (
    <div className="flex justify-around items-center mt-28">
      <div>
        <h1 className="text-7xl font-semibold">Welcome Back</h1>
        <p>Let's get you logged in</p>
      </div>
      <form className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <label className="label">Email</label>
        <input type="email" className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" />

        <span className="hover:underline cursor-pointer">Forget Password</span>

        <button className="btn btn-neutral mt-4">Login</button>

        <button
          type="button"
          //   onClick={handleGoogleSignin}
          className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer my-5"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Github Signin */}
        <button
          type="button"
          //   onClick={handleGithubSignin}
          className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <img
            src="https://img.icons8.com/fluency/48/github.png"
            alt="github"
            className="w-5 h-5"
          />
          Continue with Github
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
