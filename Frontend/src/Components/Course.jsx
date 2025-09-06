import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from '../../public/list.json'
import Card from "./Card";
import { Link } from "react-router-dom";
const Course = () => {
    
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white">
        <div className="pt-28  justify-center text-center  dark:bg-slate-900 dark:text-white ">
          <h1 className="text-2xl  md:text-4xl">
            {" "}
            we're delighted to have you{" "}
            <span className="text-pink-500">Here! :)</span>
          </h1>
          <p className="mt-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur
            nulla hic iste similique rerum omnis repellendus, non deleniti
            eligendi veniam vero harum. Vel distinctio nemo modi cum numquam,
            similique autem?
          </p>
          <Link to="/"><button className= "mt-6 bg-pink-500 text-white px-4 py-4 rounded-md hover:bg-pink-700 duration-300">back</button></Link>
         
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
           
            {
            list.map((book)=>(
                <Card key={book.id} book={book}/>
            ))
        }
        
        </div>
        


      </div>
    </>
  );
};

export default Course;
