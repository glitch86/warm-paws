import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";
import MyContainer from "../Components/MyContainer";
import Footer from "../Components/Footer";

const Root = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="min-h-screen py-8">
        <MyContainer>
          <Outlet></Outlet>
        </MyContainer>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
