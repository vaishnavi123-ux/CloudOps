/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useContext,
  useState
} from "react";

import api from "../api/axios";

const AuthContext = createContext(null);

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const saveSession = (data) => {
    localStorage.setItem("token", data.token);

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    setToken(data.token);
    setUser(data.user);
  };

  const login = async (credentials) => {
    const response = await api.post(
      "/auth/login",
      credentials
    );

    saveSession(response.data);

    return response.data;
  };

  const register = async (details) => {
    const response = await api.post(
      "/auth/register",
      details
    );

    saveSession(response.data);

    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}