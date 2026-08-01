import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
//import SavedRecipesPage from "./components/SavedRecipes/SavedRecipesPage";

//import RecipeDetailsPage from "./components/RecipeDetails/RecipeDetailsPage";
import MenuPage from "./components/MenuPage/MenuPage";
import SignFolder from "./components/SignFolder/SignFolder";
import NotFound from "./components/NotFound/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signIn" element={<SignFolder />} />
        <Route path="/" element={<MenuPage />} />
        <Route element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
