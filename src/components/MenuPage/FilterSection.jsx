import AdminSectionPage from "./AdminSectionPage";
import "./FilterSection.css";

const allCategories = ["all", "starter", "main", "sides", "desert"];
const allDiets = ["all", "Veg", "Non-Veg"];

const FilterSection = (props) => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDiet,
    setSelectedDiet,
  } = props;

  return (
    <div>
      <AdminSectionPage />
      <div className="allmenu-background-section">
        <div>
          <h3 className="category-name">CATEGORY</h3>
          <ul className="filter-card">
            {allCategories.map((eachCategory) => (
              <li key={eachCategory}>
                <button
                  className={
                    selectedCategory === eachCategory
                      ? "active category-btn"
                      : "category-btn"
                  }
                  onClick={() => setSelectedCategory(eachCategory)}
                >
                  {eachCategory}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="category-name">DIET</h3>
          <ul className="filter-card">
            {allDiets.map((eachDiet) => (
              <li key={eachDiet}>
                <button
                  className={
                    selectedDiet === eachDiet
                      ? "active category-btn"
                      : "category-btn"
                  }
                  onClick={() => setSelectedDiet(eachDiet)}
                >
                  {eachDiet}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="search-card">
          <input
            type="search"
            value={searchQuery}
            placeholder="Search by name (eg:chicken biryani)"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn">Search</button>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
