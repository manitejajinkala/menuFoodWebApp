//import React from 'react'
import "./RecipeDetailsPage.css";

const RecipeDetailsPage = () => {
  return (
    <div className="recipes-container">
      <div className="recipes-header">
        <button>
          <i class="fa-solid fa-arrow-left-long"></i> Back to Menu
        </button>
        <div className="recipes-btns-card">
          <button className="recipes-button">Saved Recipes</button>
          <button className="recipe-btn">
            <i class="fa-solid fa-check"></i>Save Recipe
          </button>
        </div>
      </div>
      <div className="recipes-top-section">
        <div className="recipe-img-container">
          <img
            src="https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80"
            alt="image"
            className="recipe-img"
          />
        </div>
        <div className="recipe-img-detials-card">
          <label className="category-label">VEG</label>
          <label className="food-type-label">STARTER </label>
          <h2>Chicken Biryani</h2>
          <p>For 2 people</p>
          <p>
            Succulent chicken marinated in yogurt, ginger-garlic paste, and
            aromatic spices, then roasted in a traditional clay tandoor until
            perfectly charred on the outside and juicy inside. Served with mint
            chutney and onion rings.
          </p>
        </div>
      </div>

      <div className="ingredients-section">
        <h3>Ingredients</h3>
        <ul className="recipes-ingredients-section">
          <li className="each-ingredient-card">
            Chicken (bone-in) <span>500 g</span>
          </li>
          <li className="each-ingredient-card">
            Chicken (bone-in) <span>500 g</span>
          </li>
          <li className="each-ingredient-card">
            Chicken (bone-in) <span>500 g</span>
          </li>
          <li className="each-ingredient-card">
            Chicken (bone-in) <span>500 g</span>
          </li>
          <li className="each-ingredient-card">
            Chicken (bone-in) <span>500 g</span>
          </li>
          <li className="each-ingredient-card">
            Chicken (bone-in) <span>500 g</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default RecipeDetailsPage;
