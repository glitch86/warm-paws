import React from "react";

const TipsCard = ({ data }) => {
  // console.log(data);
  const {tipTitle, category, description, recommendation} = data;
  return (
    <div>
      <div className="card lg:w-96 bg-base-100 card-md shadow-sm">
        <div className="card-body text-left">
          <h2 className="card-title">{tipTitle}</h2>
          <p><span className="font-semibold underline">Description:</span> <br />
            {description}
          </p>
          <p><span className="font-semibold underline">Recommendation:</span><br /> {recommendation}</p>
          <div className="justify-end card-actions">
            <span className="badge badge-primary">{category}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipsCard;
