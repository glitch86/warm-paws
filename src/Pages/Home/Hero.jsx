import React from "react";
import slider1 from "../../assets/slider1.jpg";
import slider2 from "../../assets/slider2.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css'

const Hero = () => {
  return (
    <Swiper spaceBetween={30} slidesPerView={1}>
      <SwiperSlide>
        <img src={slider1}></img>
      </SwiperSlide>
      <SwiperSlide>
        <img className=" mx-auto" src={slider2}></img>
      </SwiperSlide>
    </Swiper>
  );
};

export default Hero;
