import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Data } from "../../data/data";
import "./RecipeDetailsPage.css";

const RecipeDetailsPage = () => {
  const [isSaved, setisSaved] = useState(false);
  const navigate = useNavigate();

  const { id } = useParams();
  const dishDetails = Data.find((each) => each.id === parseInt(id));

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];
    if (saved.find((eachRecipe) => eachRecipe.id === dishDetails.id)) {
      return () => {
        setisSaved(true);
      };
    }
  }, [dishDetails.id]);

  if (!dishDetails) {
    return <p>Recipe details not found</p>;
  }

  const {
    name,
    image,
    category,
    fullDescription,
    ingredients,
    isVeg,
    servings,
  } = dishDetails;

  const handleSaveRecipe = () => {
    //get existing saved recipes or start with empty array
    const saved =
      JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

    //check if the recipe is already saved
    const isAlreadySaved = saved.find(
      (eachRecipe) => eachRecipe.id === dishDetails.id,
    );

    if (isAlreadySaved) {
      //remove recipe if already saved
      const updated = saved.filter((item) => item.id !== dishDetails.id);
      localStorage.setItem("party_menu_saved_recipes", JSON.stringify(updated));
      setisSaved(false);
    } else {
      saved.push(dishDetails);
      localStorage.setItem("party_menu_saved_recipes", JSON.stringify(saved));
      setisSaved(true);
    }
  };

  return (
    <div className="recipes-container">
      <div className="recipes-header">
        <button onClick={() => navigate("/")}>
          <i className="fa-solid fa-arrow-left-long"></i> Back to Menu
        </button>
        <div className="recipes-btns-card">
          <button
            className="recipes-button"
            onClick={() => navigate("/saved-recipes")}
          >
            Saved Recipes
          </button>
          <button
            className={isSaved ? "recipe-btn-saved " : "recipe-btn"}
            onClick={handleSaveRecipe}
          >
            {isSaved ? (
              <>
                <i className="fa-solid fa-check"></i>Saved
              </>
            ) : (
              "Save Recipe"
            )}
          </button>
        </div>
      </div>

      <div className="recipes-top-section">
        <div className="recipe-img-container">
          <img src={image} alt={`${name} image`} className="recipe-img" />
        </div>
        <div className="recipe-img-detials-card">
          <label className="category-label">{isVeg ? "VEG" : "NON-VEG"}</label>
          <label className="food-type-label">{category.toUpperCase()} </label>
          <h2>{name}</h2>
          <p>{servings}</p>
          <p>{fullDescription}</p>
        </div>
      </div>

      <div className="ingredients-section">
        <h3>Ingredients</h3>
        <ul className="recipes-ingredients-section">
          {ingredients.map((each) => (
            <li className="each-ingredient-card" key={each.name}>
              {each.name}
              <span>{each.quantity}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecipeDetailsPage;
