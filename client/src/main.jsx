import React, { createContext, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import App from "./App";
import "./index.css";

export const Context = createContext();

function Main() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const { data } = await axios.get("http://localhost:4000/api/v1/auth/me", {
        withCredentials: true,
      });
      setUser(data.user);
      setIsAuthenticated(true);
    } catch {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // 🔁 Auto re-fetch when role changes
  useEffect(() => {
    if (isAuthenticated) fetchUser();
  }, [user?.role]);

  return (
    <Context.Provider value={{ user, setUser, isAuthenticated, setIsAuthenticated, loading }}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Context.Provider>
  );
}

createRoot(document.getElementById("root")).render(<Main />);
