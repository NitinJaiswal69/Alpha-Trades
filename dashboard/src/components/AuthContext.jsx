
import { useEffect, useState } from "react";
import api, { clearDashboardToken } from "../../api/api";
import AuthStore from "./authStore";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = async () => {
    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user);
      return response.data.user;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { Promise.resolve().then(refreshAuth); }, []);

  const logout = async () => {
    try {
      await api.post("/auth/logout");
      setUser(null);
    } finally {
      clearDashboardToken();
      setUser(null);
    }
  };

  return (
    <AuthStore.Provider
      value={{
        user,
        setUser,
        loading,
        logout,
        refreshAuth,
      }}
    >
      {children}
    </AuthStore.Provider>
  );
};

