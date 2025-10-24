import React from "react";
import ServiceCards from "./ServiceCards";
import useData from "../../Hooks/useData";

const ServiceContainer = () => {
  const { datas } = useData('/services.json');

  return (
    <div className="text-center">
      <h1 className="text-3xl font-semibold my-8">All Our Services</h1>
      <div className="divider"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {datas.map((data) => (
          <ServiceCards key={data.serviceId} data={data}></ServiceCards>
        ))}
      </div>
    </div>
  );
};

export default ServiceContainer;
