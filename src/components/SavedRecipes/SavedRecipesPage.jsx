import EachSavedRecipe from "./EachSavedRecipe";
import "./SavedRecipesPage.css";

const savedRecipes = [
  {
    id: 1,
    name: "Tandoori Chicken",
    category: "main",
    isVeg: false,
    description:
      "Succulent chicken marinated in yogurt and spices, roasted in a clay oven until charred and juicy.",
    fullDescription:
      "Succulent chicken marinated in yogurt, ginger-garlic paste, and aromatic spices, then roasted in a traditional clay tandoor until perfectly charred on the outside and juicy inside. Served with mint chutney and onion rings.",
    image:
      "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      {
        name: "Chicken (bone-in)",
        quantity: "500 g",
      },
      {
        name: "Hung curd",
        quantity: "1/2 cup",
      },
      {
        name: "Kashmiri chilli",
        quantity: "1 tsp",
      },
      {
        name: "Garam masala",
        quantity: "1/2 tsp",
      },
      {
        name: "Mustard oil",
        quantity: "2 tbsp",
      },
    ],
    servings: "For 2 people",
  },
  {
    id: 2,
    name: "Dal Makhani",
    category: "main",
    isVeg: true,
    description:
      "Slow-cooked black lentils simmered overnight with butter, cream, and warming spices.",
    fullDescription:
      "Creamy black lentils slow-cooked for hours with tomatoes, butter, and cream until rich and velvety. A classic Punjabi comfort dish finished with kasuri methi.",
    image:
      "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      {
        name: "Black urad dal",
        quantity: "1 cup",
      },
      {
        name: "Butter",
        quantity: "3 tbsp",
      },
      {
        name: "Fresh cream",
        quantity: "1/4 cup",
      },
      {
        name: "Tomato puree",
        quantity: "1/2 cup",
      },
      {
        name: "Ginger-garlic paste",
        quantity: "1 tbsp",
      },
    ],
    servings: "For 2 people",
  },
  {
    id: 3,
    name: "Paneer Tikka",
    category: "starter",
    isVeg: true,
    description:
      "Cubes of cottage cheese grilled with bell peppers and onion in spiced marinade.",
    fullDescription:
      "Soft paneer cubes and vegetables marinated in hung curd and tandoori masala, skewered and grilled until lightly smoky. Served with lemon and chaat masala.",
    image:
      "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      {
        name: "Paneer",
        quantity: "250 g",
      },
      {
        name: "Bell pepper",
        quantity: "1 Pc",
      },
      {
        name: "Onion",
        quantity: "1 Pc",
      },
      {
        name: "Tandoori masala",
        quantity: "2 tsp",
      },
      {
        name: "Hung curd",
        quantity: "1/2 cup",
      },
      {
        id: 5,
        name: "Gulab Jamun",
        category: "desert",
        isVeg: true,
        description:
          "Soft milk-solid dumplings soaked in rose-cardamom sugar syrup.",
        fullDescription:
          "Golden fried khoya balls soaked in warm sugar syrup infused with rose water and cardamom. Served warm with a sprinkle of pistachios.",
        image:
          "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
        ingredients: [
          {
            name: "Khoya",
            quantity: "200 g",
          },
          {
            name: "Sugar",
            quantity: "1 cup",
          },
          {
            name: "Rose water",
            quantity: "1 tsp",
          },
          {
            name: "Cardamom powder",
            quantity: "1/2 tsp",
          },
          {
            name: "Ghee",
            quantity: "for frying",
          },
        ],
        servings: "For 4 people",
      },
      {
        id: 6,
        name: "Jeera Rice",
        category: "sides",
        isVeg: true,
        description:
          "Fragrant basmati rice tempered with cumin seeds and ghee.",
        fullDescription:
          "Fluffy basmati rice cooked with whole cumin seeds, bay leaf, and ghee for a light aromatic side that pairs with any curry.",
        image:
          "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
        ingredients: [
          {
            name: "Basmati rice",
            quantity: "1 cup",
          },
          {
            name: "Cumin seeds",
            quantity: "1 tsp",
          },
          {
            name: "Ghee",
            quantity: "2 tbsp",
          },
          {
            name: "Bay leaf",
            quantity: "1 Pc",
          },
          {
            name: "Salt",
            quantity: "to taste",
          },
        ],
        servings: "For 2 people",
      },
    ],
    servings: "For 2 people",
  },
  {
    id: 4,
    name: "Chicken 65",
    category: "starter",
    isVeg: false,
    description:
      "Crispy fried chicken bites tossed with curry leaves, chilli, and South Indian spices.",
    fullDescription:
      "Bite-sized chicken marinated in chilli and curry leaf tempering, deep-fried until crisp, then tossed with yogurt and spice mix for a fiery starter.",
    image:
      "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      {
        name: "Chicken cubes",
        quantity: "400 g",
      },
      {
        name: "Curry leaves",
        quantity: "12 leaves",
      },
      {
        name: "Red chilli powder",
        quantity: "1 tsp",
      },
      {
        name: "Corn flour",
        quantity: "2 tbsp",
      },
      {
        name: "Yogurt",
        quantity: "3 tbsp",
      },
    ],
    servings: "For 2 people",
  },
  {
    id: 5,
    name: "Gulab Jamun",
    category: "desert",
    isVeg: true,
    description:
      "Soft milk-solid dumplings soaked in rose-cardamom sugar syrup.",
    fullDescription:
      "Golden fried khoya balls soaked in warm sugar syrup infused with rose water and cardamom. Served warm with a sprinkle of pistachios.",
    image:
      "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      {
        name: "Khoya",
        quantity: "200 g",
      },
      {
        name: "Sugar",
        quantity: "1 cup",
      },
      {
        name: "Rose water",
        quantity: "1 tsp",
      },
      {
        name: "Cardamom powder",
        quantity: "1/2 tsp",
      },
      {
        name: "Ghee",
        quantity: "for frying",
      },
    ],
    servings: "For 4 people",
  },
  {
    id: 6,
    name: "Jeera Rice",
    category: "sides",
    isVeg: true,
    description: "Fragrant basmati rice tempered with cumin seeds and ghee.",
    fullDescription:
      "Fluffy basmati rice cooked with whole cumin seeds, bay leaf, and ghee for a light aromatic side that pairs with any curry.",
    image:
      "https://images.unsplash.com/photo-1775211578178-61f06027adf3?auto=format&fit=crop&w=1200&q=80",
    ingredients: [
      {
        name: "Basmati rice",
        quantity: "1 cup",
      },
      {
        name: "Cumin seeds",
        quantity: "1 tsp",
      },
      {
        name: "Ghee",
        quantity: "2 tbsp",
      },
      {
        name: "Bay leaf",
        quantity: "1 Pc",
      },
      {
        name: "Salt",
        quantity: "to taste",
      },
    ],
    servings: "For 2 people",
  },
];

const SavedRecipesPage = () => {
  return (
    <div className="saved-recipe-container">
      <div className="saved-recipe-topsection">
        <h2>Saved Recipes</h2>
        <button>Back to menu</button>
      </div>
      <p> 0 recipes saved</p>

      {savedRecipes.length > 0 ? (
        <ul className="all-dish-items-container">
          {savedRecipes.map((each) => (
            <EachSavedRecipe key={each.id} dishDetails={each} />
          ))}
        </ul>
      ) : (
        <div className="no-saved-recipes-card">
          <p>No saved recipes yet.</p>
          <div>
            <a href="">Browse the menu</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedRecipesPage;
