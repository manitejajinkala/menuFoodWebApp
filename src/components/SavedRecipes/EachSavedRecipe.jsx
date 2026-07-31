//import React from "react";
import "./EachSavedRecipe.css";

const EachSavedRecipe = ({ dishDetails }) => {
  const { image, category, isVeg, name, description, servings } = dishDetails;
  return (
    <li className="each-recipe-card">
      <div className="each-recipe-img-card">
        <img src={image} alt={`${name} image`} className="" />
        <span className={isVeg ? "veg-label" : "non-veg-style-label"}>
          {isVeg ? "VEG" : "NON-VEG"}
        </span>
      </div>
      <div className="each-recipe-card-details">
        <p className="each-recipe-card-category">{category}</p>
        <h3>{name}</h3>
        <p>{description} </p>
        <p>{servings} </p>
        <button>Remove</button>
      </div>
    </li>
  );
};

export default EachSavedRecipe;
