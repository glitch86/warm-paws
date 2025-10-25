import React from "react";
import Vets from "../../Components/Vets";
import useData from "../../Hooks/useData";

const ExperVets = () => {
  const { datas } = useData("/vets.json");
  return (
    <div className="text-center my-9">
        <h1 className="my-3 text-2xl font-semibold">Meet Our Expert Vets</h1>
      <div>
        {datas.map((data) => (
          <Vets key={data.vetId} data={data}></Vets>
        ))}
      </div>
    </div>
  );
};

export default ExperVets;
