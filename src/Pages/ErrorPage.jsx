import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import MyContainer from "../Components/MyContainer";

const ErrorPage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <MyContainer>
        <div>error</div>
      </MyContainer>
      <Footer></Footer>
    </div>
  );
};

export default ErrorPage;
