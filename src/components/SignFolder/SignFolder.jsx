import { useState } from "react";
import { useNavigate } from "react-router-dom";

import FoodPhoto from "../../assets/foodmenu_photo.jpg";
import "./SignFolder.css";

const SignFolder = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEmail = (e) => setEmail(e.target.value);
  const handlePassword = (e) => setPassword(e.target.value);

  async function formValidation(event) {
    event.preventDefault();

    const userDetails = { email, password };
    if (email.trim() === "" || password.trim() === "") {
      alert("Email and password are required!");
      return;
    }

    const url = "https://serverless-api-teal.vercel.app/api/auth/signin";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(userDetails),
    };
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        const jsonData = await response.json();
        localStorage.setItem("party_menu_token", jsonData.data.token);
        localStorage.setItem(
          "party_menu_user",
          JSON.stringify(jsonData.data.user),
        );
        navigate("/");
      } else {
        console.log("Error found");
        alert("Login failed.Please check your credentials");
      }
    } catch (e) {
      console.log(e);
      alert("Something went wrong.Please try again.");
    }
  }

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
        <form onSubmit={formValidation}>
          <div className="input-field-card">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              value={email}
              id="email"
              placeholder="Enter email...."
              onChange={handleEmail}
            />
          </div>
          <div className="input-field-card">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              value={password}
              id="password"
              placeholder="Enter password...."
              onChange={handlePassword}
            />
          </div>
          <button className="signIn-btn" type="submit">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignFolder;
