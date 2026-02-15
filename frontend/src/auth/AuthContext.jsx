import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from cookie session
  const fetchMe = async () => {
    try {
      const res = await api.get("/auth/me");
      setUser(res.data.user);
      return res.data.user;
    } catch (err) {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Load session ONCE safely
  useEffect(() => {

    const initAuth = async () => {
      await fetchMe();
    };

    initAuth();

  }, []);

  // LOGIN
  const login = async (credentials) => {
    await api.post("/auth/login", credentials);
    return await fetchMe();
  };

  const logout = async () => {
  try {
    await api.post("/auth/logout");
  } catch (err) {
    console.log("Logout error");
  } finally {
    setUser(null);
  }
};

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
