import { createContext, useState, useContext, useEffect } from "react";
import { loginRequest, registerRequest, verifyTokenRequest, logoutRequest } from "../api/auth";
import Cookies from "js-cookie";

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginErrors, setLoginErrors] = useState([]);
  const [registerErrors, setRegisterErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  const signup = async (data) => {
    try {
      const res = await registerRequest(data);
      setUser(res.data);
      setIsAuthenticated(true);
      setRegisterErrors([]);
    } catch (error) {
      const msg = error.response?.data?.message || "Error al registrarse";
      setRegisterErrors([msg]);
    }
  };

  const login = async (userData) => {
    try {
      const res = await loginRequest(userData);
      setUser(res.data);
      setIsAuthenticated(true);
      setLoginErrors([]);
      console.log("AuthContext login — user:", res.data);
    } catch (err) {
      console.error("login err:", err);
      const payload = err.response?.data;
      // Maneja arrays / strings
      if (Array.isArray(payload)) setLoginErrors(payload);
      else setLoginErrors([payload?.message || "Error al iniciar sesión"]);
    }
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } catch (err) {
      console.log("Error al cerrar sesión:", err);
    }
    Cookies.remove("token");
    setIsAuthenticated(false);
    setUser(null);
  };

  useEffect(() => {
    if (loginErrors.length > 0) {
      const t = setTimeout(() => setLoginErrors([]), 5000);
      return () => clearTimeout(t);
    }
  }, [loginErrors]);

  useEffect(() => {
    if (registerErrors.length > 0) {
      const t = setTimeout(() => setRegisterErrors([]), 5000);
      return () => clearTimeout(t);
    }
  }, [registerErrors]);

  useEffect(() => {
    async function checkAuth() {
      setLoading(true);
      const token = Cookies.get("token");
      if (!token) {
        setIsAuthenticated(false);
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        const res = await verifyTokenRequest();
        setUser(res.data);
        setIsAuthenticated(true);
      } catch (err) {
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{
      signup,
      login,
      logout,
      user,
      isAuthenticated,
      loginErrors,
      registerErrors,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};