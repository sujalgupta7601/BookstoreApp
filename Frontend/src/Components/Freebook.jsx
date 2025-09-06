import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../../public/list.json";
import Card from "./Card";

const Freebook = () => {
  const freebooks = list.filter((book) => book.price === "$0");
  var settings = {
    dots: true,
    infinite: false,
    speed: 900,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 ">
        <div>
          <h1 className="text-2xl font-semibold pb-2">Free offered courses</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quae
            doloribus maxime labore soluta officiis suscipit ut voluptatibus
            eaque doloremque quam.
          </p>
        </div>
        <div className="">
          <Slider {...settings}>
            {freebooks.map((book) => (
              <Card book={book} key={book.id} />
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
};

export default Freebook;
