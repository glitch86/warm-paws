import React from "react";

const SignPage = () => {
  return (
    <div className="flex flex-col md:flex-row gap-10 justify-around items-center mt-28">
      <div>
        <h1 className="text-7xl font-semibold">Welcome Back</h1>
        <p>Let's get you logged in</p>
      </div>
      <form className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <label className="label">Email</label>
        <input type="text" className="input" placeholder="Name" />

        <label className="label">Email</label>
        <input type="url" className="input" placeholder="Photo URL" />

        <label className="label">Email</label>
        <input type="email" className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input type="password" className="input" placeholder="Password" />

        {/* <span className="hover:underline cursor-pointer">Forget Password</span> */}

        <button className="btn btn-neutral mt-4">Sign Up</button>
      </form>
    </div>
  );
};

export default SignPage;
