//import React from "react";
import { useState } from "react";
import FilterSection from "./FilterSection";
import { Data } from "../../data/data";
import "./MenuPage.css";
import EachDishItem from "./EachDishItem";

const MenuPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDiet, setSelectedDiet] = useState("all");

  const filteredDishItems = Data.filter((each) => {
    const searchBasedItems = each.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const searchCategoryItems =
      selectedCategory === "all" || each.category === selectedCategory;
    const seachDietItems =
      selectedDiet === "all" ||
      (selectedDiet === "Veg" && each.isVeg === true) ||
      (selectedDiet === "Non-Veg" && each.isVeg === false);
    return searchBasedItems && searchCategoryItems && seachDietItems;
  });

  return (
    <div className="menu-container">
      <div>
        <FilterSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDiet={selectedDiet}
          setSelectedDiet={setSelectedDiet}
        />

        <p className="all-items-length">
          {filteredDishItems.length} items Found
        </p>
        {filteredDishItems.length > 0 ? (
          <ul className="all-dish-items-container">
            {filteredDishItems.map((eachData) => (
              <EachDishItem key={eachData.id} dishDetails={eachData} />
            ))}
          </ul>
        ) : (
          <p className="no-dishes-found-msg">
            No dishes found. Try different filters.
          </p>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
