import React from "react";
import Button from "./Button";
import { cardContents } from "./data";

const Products = () => {
  return (
    <div className="w-full py-[10rem] px-2 bg-white">
      <div className="layout grid md:grid-cols-3 gap-8">
        {cardContents.map((card) => {
          return (
            <div
              key={card.id}
              className={`${card.cardBg} shadow-xl w-full p-4 my-4 rounded-lg hover:scale-105 duration-300`}
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-20 mx-auto mt-[-3rem]"
              />
              <h1 className="text-center font-bold text-2xl my-8">
                {card.title}
              </h1>
              <h1 className="text-center font-extrabold text-2xl">
                {card.price}
              </h1>
              <p className="text-center font-semibold text-lg mt-8">
                {card.storage} GB Storage
              </p>
              <hr className="text-gray-200 my-2" />
              <p className="text-center font-semibold text-lg">
                {card.user} Granted User
              </p>
              <hr className="text-gray-200 my-2" />
              <p className="text-center font-semibold text-lg">
                Send Up to {card.gig} GB
              </p>
              <hr className="text-gray-200 my-2" />
              <Button
              content={"Start trial"} 
              type={"button"}
              className="bg-green-400 hover:bg-green-600 block mx-auto my-6"/>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
