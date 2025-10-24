import React from "react";
import Container from "../Components/CardContainer/Container";
import BookServices from "../Components/OurServices/BookServices";
import ServiceContainer from "../Components/OurServices/ServiceContainer";

const ServicePage = () => {
  return (
    <div>
      <ServiceContainer></ServiceContainer>
      <div className="flex justify-center text-center">
        <BookServices></BookServices>
      </div>
    </div>
  );
};

export default ServicePage;
