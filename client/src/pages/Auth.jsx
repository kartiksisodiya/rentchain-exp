import React, { useContext, useState } from "react";
import "../styles/Auth.css";
import { Context } from "../main";
import { Navigate } from "react-router-dom";
import Register from "../components/Register";
import Login from "../components/Login";

const Auth = () => {
  const { isAuthenticated, user, loading } = useContext(Context);
  const [isLogin, setIsLogin] = useState(true);

  // ✅ Wait until user data is fully loaded
  if (loading) {
    return <div className="text-center mt-20 text-xl">Loading...</div>;
  }

  // ✅ After loading completed → redirect properly
  if (isAuthenticated && user) {
    if (user.role === "landlord") return <Navigate to="/landlord" />;
    if (user.role === "admin") return <Navigate to="/admin" />;
    return <Navigate to="/tenant" />;
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-toggle">
          <button
            className={`toggle-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={`toggle-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {isLogin ? <Login /> : <Register />}
      </div>
    </div>
  );
};

export default Auth;
