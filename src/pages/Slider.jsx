import React from "react";
import Slider from "react-slick";


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../assets/s1.jpg";
import img2 from "../assets/s2.jpg";   
import img3 from "../assets/s3.png";
import img4 from "../assets/s4.jpg";


function PauseOnHover() {
  var settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true
  };

  return (
    <div className="slider-container w-full h-[200px] m-6">
      <Slider {...settings}>
        <div>
          <img src={img1} alt="Slide 1" className="w-full h-[200px] object-cover"/>
        </div>
        <div>
          <img src={img2} alt="Slide 2" className="w-full h-[200px]"/>
        </div>
        <div>
          <img src={img3} alt="Slide 3" className="w-full h-[200px] object-cover"/>
        </div>
        <div>
          <img src={img4} alt="Slide 4" className="w-full h-[200px] object-cover"/>
        </div>
      </Slider>
    </div>
  );
}

export default PauseOnHover;
