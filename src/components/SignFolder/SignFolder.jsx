import "./SignFolder.css";
import FoodPhoto from "../../assets/foodmenu_photo.jpg";

const SignFolder = () => {
  return (
    <div className="sign-in-bgContainer">
      <div className="sign-in-card-container">
        <div className="img-card">
          <img
            src={FoodPhoto}
            alt={`${FoodPhoto} photo`}
            className="signIn-food-img"
          />
        </div>
        <div className="sign-in-details-card">
          <h2>Party Menu</h2>
          <p>Sign in to explore our delicious menu</p>
        </div>
        <form>
          <div className="input-field-card">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Enter email...." />
          </div>
          <div className="input-field-card">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password...."
            />
          </div>
          <button className="signIn-btn">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default SignFolder;
