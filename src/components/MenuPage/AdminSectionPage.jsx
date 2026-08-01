//import React from "react";
import "./AdminSectionPage.css";

const allButtons = ["Saved Recipes", "Logout"];

const AdminSectionPage = () => {
  const userDetails = JSON.parse(localStorage.getItem("party_menu_user"));

  return (
    <div className="admin-section">
      <div className="admin-section-details">
        <h2>Party Menu</h2>
        <p>Welcome, {userDetails.name}</p>
      </div>

      <ul className="admin-card-buttons">
        {allButtons.map((eachButton) => (
          <li key={eachButton}>
            <button>{eachButton}</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminSectionPage;
