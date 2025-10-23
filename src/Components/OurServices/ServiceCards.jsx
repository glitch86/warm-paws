import React from "react";
import { FaDollarSign, FaStar } from "react-icons/fa";
import { GiEmptyHourglass } from "react-icons/gi";

const ServiceCards = ({ data }) => {
  const {
    serviceName,
    image,
    rating,
    price,
    description,
    category,
    providerName,
    providerEmail,
    slotsAvailable,
  } = data;
  return (
    <div className="card lg:card-side bg-base-100 shadow-sm hover:-translate-y-3 transition-transform">
      <figure>
        <img src={image} alt="Album" />
      </figure>
      <div className="card-body text-left">
        <h2 className="card-title">{serviceName}</h2>
        <p>Click the button to listen on Spotiwhy app.</p>
        <div className="divider"></div>
        <p>
          <span className="font-semibold">Description: </span>
          {description}
        </p>
        <p>
          Provider: <span className="font-semibold">{providerName}</span>
        </p>
        <p>
          Email: <span className="font-semibold">{providerEmail}</span>
        </p>
        <div className="flex gap-5">
          <div className="text-center">
            <p>Price</p>
            <div className="divider m-0"></div>
            <div className="flex items-center">
              <FaDollarSign />
              {price}
            </div>
          </div>
          <div className="divider mx-0 lg:divider-horizontal"></div>
          <div className="text-center">
            <p> Rating</p>
            <div className="divider m-0"></div>
            <div className="flex gap-1 items-center">
              <FaStar></FaStar>
              {rating}
            </div>
          </div>
          <div className="divider mx-0 lg:divider-horizontal"></div>
          <div className="text-center">
            <p>Slots</p>
            <div className="divider m-0"></div>
            <div className="flex items-center">
              <GiEmptyHourglass></GiEmptyHourglass>
              {slotsAvailable}
            </div>
          </div>
        </div>

        <div className="card-actions justify-end">
          <button className="badge badge-primary">{category}</button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCards;
