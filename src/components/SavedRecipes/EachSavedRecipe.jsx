//import React from "react";
import "./EachSavedRecipe.css";

const EachSavedRecipe = ({ dishDetails, onRemove }) => {
  const { id, image, category, isVeg, name, description, servings } =
    dishDetails;

  const handleRemoveRecipe = () => {
    const savedRecipes =
      JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

    const updatedSavedRecipes = savedRecipes.filter(
      (eachRecipe) => eachRecipe.id !== id,
    );

    localStorage.setItem(
      "party_menu_saved_recipes",
      JSON.stringify(updatedSavedRecipes),
    );

    if (onRemove) {
      onRemove(id);
    }
  };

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
        <button onClick={handleRemoveRecipe}>Remove</button>
      </div>
    </li>
  );
};

export default EachSavedRecipe;
