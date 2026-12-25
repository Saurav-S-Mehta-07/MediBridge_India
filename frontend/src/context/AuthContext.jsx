import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get("/api/v1/auth/me")
      .then(({ data }) => {
        if (!active) return;
        setUser(data.data.user);
        setProfile(data.data.profile);
        setCsrfToken(data.data.csrfToken || "");
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  async function login(email, password) {
    const { data } = await api.post("/api/v1/auth/login", { email, password });
    setUser(data.data.user);
    setCsrfToken(data.data.csrfToken);
    return data.data.user;
  }

  async function register(input) {
    const { data } = await api.post("/api/v1/auth/register", input);
    setUser(data.data.user);
    setCsrfToken(data.data.csrfToken);
    return data.data.user;
  }

  async function logout() {
    await api.post(
      "/api/v1/auth/logout",
      {},
      { headers: { "X-CSRF-Token": csrfToken } },
    );
    setUser(null);
    setProfile(null);
    setCsrfToken("");
  }

  return (
    <AuthContext.Provider
      value={{ user, profile, csrfToken, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
