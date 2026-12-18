import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  loginRequest,
  logoutRequest,
  registerRequest,
  updateProfileRequest,
  verifyTokenRequest,
} from "../api/auth.api";
import { extractApiError } from "../api/client";

const AuthContext = createContext(null);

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

  const signup = useCallback(async (payload) => {
    try {
      const res = await registerRequest(payload);
      setUser(res.data);
      setIsAuthenticated(true);
      setRegisterErrors([]);
      return { success: true, user: res.data };
    } catch (error) {
      const message = extractApiError(error, "Error al registrarse");
      setRegisterErrors([message]);
      return { success: false, error: message };
    }
  }, []);

  const login = useCallback(async (credentials) => {
    try {
      const res = await loginRequest(credentials);
      setUser(res.data);
      setIsAuthenticated(true);
      setLoginErrors([]);
      return { success: true, user: res.data };
    } catch (error) {
      const message = extractApiError(error, "Error al iniciar sesión");
      setLoginErrors([message]);
      return { success: false, error: message };
    }
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    try {
      const res = await updateProfileRequest(profileData);
      setUser(res.data);
      return { success: true, user: res.data };
    } catch (error) {
      return {
        success: false,
        error: extractApiError(error, "No se pudo actualizar el perfil"),
      };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // Clear local auth state even if the cookie expired server-side
    } finally {
      setIsAuthenticated(false);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    if (loginErrors.length === 0) return undefined;
    const timer = setTimeout(() => setLoginErrors([]), 5000);
    return () => clearTimeout(timer);
  }, [loginErrors]);

  useEffect(() => {
    if (registerErrors.length === 0) return undefined;
    const timer = setTimeout(() => setRegisterErrors([]), 5000);
    return () => clearTimeout(timer);
  }, [registerErrors]);

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        const res = await verifyTokenRequest();
        if (isMounted) {
          setUser(res.data);
          setIsAuthenticated(true);
        }
      } catch {
        if (isMounted) {
          setUser(null);
          setIsAuthenticated(false);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    checkAuth();
    return () => {
      isMounted = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      signup,
      login,
      logout,
      updateProfile,
      user,
      isAuthenticated,
      loginErrors,
      registerErrors,
      loading,
    }),
    [
      signup,
      login,
      logout,
      updateProfile,
      user,
      isAuthenticated,
      loginErrors,
      registerErrors,
      loading,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
