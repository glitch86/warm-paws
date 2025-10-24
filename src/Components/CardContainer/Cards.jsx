import React from "react";
import { Link } from "react-router";

const Cards = ({ data }) => {
  const { serviceName, image, rating, price } = data;
  // console.log(data);

  return (
    <div className="card bg-base-100 w-fit lg:w-96 shadow-sm hover:-translate-y-3 transition-transform">
      <figure className="px-7  pt-10">
        <img
          src={image}
          alt="Shoes"
          className="rounded-xl w-[239px] h-[190px] object-cover "
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title">{serviceName}</h2>
        <div className="flex justify-between items-center w-full my-3">
          <div className="justify-self-center flex-1">
            <span>Rating: {rating}</span>
          </div>
          <div className="justify-self-center flex-1">
            <span>Price: {price}</span>
          </div>
        </div>
        <div className="card-actions">
          <button className="btn btn-primary">
            <Link to="/services">View Details</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
