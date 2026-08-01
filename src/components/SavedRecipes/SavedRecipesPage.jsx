import { useNavigate } from "react-router-dom";
import { useState } from "react";
import EachSavedRecipe from "./EachSavedRecipe";
import "./SavedRecipesPage.css";

const SavedRecipesPage = () => {
  const [savedRecipes, setSavedRecipes] = useState(
    JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [],
  );

  const handleRemove = (id) => {
    setSavedRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };
  const navigate = useNavigate();
  return (
    <div className="saved-recipe-container">
      <div className="saved-recipe-topsection">
        <h2>Saved Recipes</h2>
        <button
          onClick={() => {
            navigate("/");
          }}
        >
          Back to menu
        </button>
      </div>
      <p> {savedRecipes.length} recipes saved</p>

      {savedRecipes.length > 0 ? (
        <ul className="all-dish-items-container">
          {savedRecipes.map((each) => (
            <EachSavedRecipe
              key={each.id}
              dishDetails={each}
              onRemove={handleRemove}
            />
          ))}
        </ul>
      ) : (
        <div className="no-saved-recipes-card">
          <p>No saved recipes yet.</p>
          <div>
            <button
              className="browseMenu-btn"
              onClick={() => {
                navigate("/");
              }}
            >
              Browse the menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedRecipesPage;
