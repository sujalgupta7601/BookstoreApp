import React from "react";
import sujal from "../../public/sujal.jpg"
import banner from "../../public/bookstore_2.png"
const About = () => {
  return (
    <>
      <div className="bg-slate-950 text-white h-screen w-screen flex items-center justify-center flex-col gap-y-10">
        <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold">CodeLoom</h1>
        <p>
          “We deliver scalable, custom software solutions by blending technical
          expertise with agile processes to drive innovation and lasting
          business impact.”
        </p>
        </div>
      
      <div>
        <div className="avatar avatar-online">
          <div className="w-24 rounded-full">
            <img src={sujal} />
          </div>
        </div>
        <div className="avatar avatar-offline">
          <div className="w-24 rounded-full">
            <img src={banner} />
          </div>
        </div>
      </div>
      <a href="/"><button className= "mt-6 bg-pink-500 text-white px-4 py-4 rounded-md hover:bg-pink-700 duration-300">back</button></a>
      </div>
    </>
  );
};

export default About;
