import { BrowserRouter, Routes, Route } from "react-router-dom";

import SignFolder from "./components/SignFolder/SignFolder";
import MenuPage from "./components/MenuPage/MenuPage";
import RecipeDetailsPage from "./components/RecipeDetails/RecipeDetailsPage";
import SavedRecipesPage from "./components/SavedRecipes/SavedRecipesPage";
import NotFound from "./components/NotFound/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signIn" element={<SignFolder />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MenuPage />
            </ProtectedRoute>
          }
        />

        <Route path="/saved-recipes" element={<SavedRecipesPage />} />
        <Route path="/menu/:id" element={<RecipeDetailsPage />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
