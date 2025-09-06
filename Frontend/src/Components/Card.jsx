import React from "react";

function Card ({book}){
    
  return (
    <>
      <div>
        <div className="card bg-base-100 w-80 h-96  shadow-xl mt-4 my-3 hover:scale-105 duration-200  dark:bg-slate-900 dark:text-white">
          <figure>
            <img
              src={book.image}
              alt={book.name}
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {book.name}
              <div className="badge badge-secondary">free</div>
            </h2>
            <p>{book.title}</p>
            <div className="card-actions justify-between">
              <div className="border-[2px] px-3 py-1 rounded-full cursor-pointer hover:bg-pink-500 ">{book.price}</div> 
              <div className="border-[2px] cursor-pointer px-3 py-1  rounded-full hover:bg-pink-500 duration-200 hover:text-white ">buy now</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
