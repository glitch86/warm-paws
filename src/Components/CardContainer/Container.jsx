import React from "react";
import useData from "../../Hooks/useData";
import Cards from "./Cards";

const Container = () => {
  const services = useData();
  const { datas } = services;

  console.log(datas);

  return (
    <div className="text-center my-13">
      <h2 className="text-2xl font-semibold my-5">Popular Winter Care Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {datas.map((data) => (
          <Cards key={data.serviceId} data={data}></Cards>
        ))}
      </div>
    </div>
  );
};

export default Container;
