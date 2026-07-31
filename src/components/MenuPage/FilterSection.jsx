//import React from "react";
import AdminSectionPage from "./AdminSectionPage";
import "./FilterSection.css";

const allCategories = ["All", "Starter", "Main", "Sides", "Desert"];
const allDiets = ["All", "Veg", "Non-Veg"];

const FilterSection = () => {
  return (
    <div>
      <AdminSectionPage />
      <div className="allmenu-background-section">
        <div>
          <h3 className="category-name">CATEGORY</h3>
          <ul className="filter-card">
            {allCategories.map((eachCategory) => (
              <li key={eachCategory}>
                <button className="category-btn">{eachCategory}</button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="category-name">DIET</h3>
          <ul className="filter-card">
            {allDiets.map((eachDiet) => (
              <li key={eachDiet}>
                <button className="category-btn">{eachDiet}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="search-card">
          <input
            type="search"
            placeholder="Search by name (eg:chicken biryani)"
            className=""
          />
          <button className="search-btn">Search</button>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
