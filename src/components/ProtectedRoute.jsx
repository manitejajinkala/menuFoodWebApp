import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  //check if user has a token in localStorage
  const isAuthenticated = localStorage.getItem("party_menu_token");

  if (!isAuthenticated) {
    // If not logged in, redirect to signIn
    return <Navigate to="/signIn" replace />;
  }

  // If logged in, render the protected page
  return children;
};

export default ProtectedRoute;
