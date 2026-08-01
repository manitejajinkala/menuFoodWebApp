import { Link } from "react-router-dom";
import "./EachDishItem.css";

const EachDishItem = ({ dishDetails }) => {
  const { id, name, image, description, category, isVeg, servings } =
    dishDetails;
  return (
    <Link to={`/menu/${id}`} className="link">
      <li className="each-dish-card">
        <div className="img-container">
          <img src={image} alt={`${name} image`} />
          <span className={isVeg ? "veg-label" : "non-veg-style-label"}>
            {isVeg ? "VEG" : "NON-VEG"}
          </span>
        </div>
        <div className="dish-details-card">
          <label>{category}</label>
          <h3>{name}</h3>
          <p>{description}</p>
          <p>{servings} </p>
        </div>
      </li>
    </Link>
  );
};

export default EachDishItem;
