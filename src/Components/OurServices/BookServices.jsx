import React from "react";
import { toast } from "react-hot-toast";

const BookServices = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success("Service booked.");
  };
  return (
    <div>
      <h1 className="text-3xl font-semibold my-7">Book Service</h1>
      <form
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        onSubmit={handleSubmit}
      >
        <label className="label">Your Name</label>
        <input type="text" className="input" placeholder="Name" name="name" />

        <label className="label">Your Email</label>
        <input
          type="email"
          className="input"
          placeholder="Email"
          name="email"
        />

        <button className="btn btn-neutral mt-4">Login</button>
      </form>
    </div>
  );
};

export default BookServices;
