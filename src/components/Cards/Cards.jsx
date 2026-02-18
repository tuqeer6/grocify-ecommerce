import React from "react";
import { FaHeart, FaPlus } from "react-icons/fa";
import Button from "../Button/Button";

const Cards = (props) => {
  return (
    <div className="bg-zinc-100 p-5 rounded-xl flex flex-col justify-between">
      {/* Card Icons */}
      <div className="flex justify-between">
        <span className="text-3xl text-zinc-300">
          <FaHeart />
        </span>

    
        <button className="bg-linear-to-b from-orange-400 to-orange-500 text-white text-xl py-2 px-3">
          <FaPlus />
        </button>
      </div>

      {/* Card IMG */}
      <div className="flex items-center justify-center">
        <img src={props.image} className="h-50 w-full object-contain"/>
      </div>

      {/* Card Content */}
      <div className="text-center">
        <h3 className="text-2xl font-semibold">{props.name}</h3>
        <p className="text-2xl font-bold my-4">${props.price.toFixed(2) }</p>
        <Button content="Shop Now" />
      </div>
    </div>
  );
};

export default Cards;
