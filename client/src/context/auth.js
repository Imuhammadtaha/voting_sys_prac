import React, { useState, useEffect, useContext, createContext } from "react";
import axios from "axios";
import PropTypes from "prop-types";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: "",
  });

  // Default axios header setup
  axios.defaults.headers.common["Authorization"] = auth?.token;

  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parseData = JSON.parse(data);
      setAuth({
        ...auth,
        user: parseData.user,
        token: parseData.token,
      });
    }
    // eslint-disable-next-line
  }, []);

  return React.createElement(
    AuthContext.Provider,
    { value: [auth, setAuth] },
    children
  );
};

// Prop types validation
AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Custom hook
const useAuth = () => useContext(AuthContext);

export { useAuth, AuthProvider };
