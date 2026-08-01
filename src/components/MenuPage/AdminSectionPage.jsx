//import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminSectionPage.css";

const AdminSectionPage = () => {
  const navigate = useNavigate();
  const userDetails = JSON.parse(localStorage.getItem("party_menu_user"));

  const totalSavedRcipes =
    JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

  function onHandleLogout() {
    localStorage.removeItem("party_menu_token");
    navigate("/signIn");
  }

  return (
    <div className="admin-section">
      <div className="admin-section-details">
        <h2>Party Menu</h2>
        <p>Welcome, {userDetails.name}</p>
      </div>

      <div className="admin-card-buttons">
        <button
          onClick={() => {
            navigate("/saved-recipes");
          }}
        >
          <span>{totalSavedRcipes.length}</span>Saved Recipes
        </button>

        <button onClick={onHandleLogout}>Log out</button>
      </div>
    </div>
  );
};

export default AdminSectionPage;
