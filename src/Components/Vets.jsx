import React from "react";

const Vets = ({ data }) => {
  // console.log(data)
  const {
    name,
    specialty,
    experience,
    clinicName,
    email,
    phone,
    photoURL,
    about,
  } = data;
  return (
    <div className="card md:card-side  bg-base-100 shadow-sm my-6">
      <figure>
        <img
          src={photoURL}
          className="h-[200px] w-[200px] object-cover"
          alt="Movie"
        />
      </figure>
      <div className="card-body text-left ">
        <h2 className="card-title">{name}</h2>
        <p>{about}</p>
        <div className="text-wrap">
          <p>
            <span className="font-semibold">Speciality:</span>
            {specialty}
          </p>
          <p>
            <span className="font-semibold">Experience:</span>
            {experience}
          </p>
          <p>
            <span className="font-semibold">ClinicName:</span>
            {clinicName}
          </p>
          <p>
            <span className="font-semibold">Phone:</span>
            {phone}
          </p>
          <p>
            <span className="font-semibold">Email:</span>
            {email}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Vets;
