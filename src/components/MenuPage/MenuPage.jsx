//import React from "react";
import FilterSection from "./FilterSection";
import { Data } from "../../data/data";
import "./MenuPage.css";
import EachDishItem from "./EachDishItem";

const MenuPage = () => {
  //console.log("Data", Data);
  return (
    <div className="menu-container">
      <div>
        <FilterSection />

        <p className="all-items-length">50 items Found</p>
        {Data.length > 0 ? (
          <ul className="all-dish-items-container">
            {Data.map((eachData) => (
              <EachDishItem key={eachData.id} dishDetails={eachData} />
            ))}
          </ul>
        ) : (
          <p className="no-dishes-found-msg">
            No dishes found. Try different filters.
          </p>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
