import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { signup as apiSignup, login as apiLogin, verifyLoginOtp as apiVerifyLoginOtp } from "../lib/api";

const AuthContext = createContext(null);
const STORAGE_KEY = "elanor_auth_v1";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.token && parsed?.user) {
          setToken(parsed.token);
          setUser(parsed.user);
        }
      }
    } catch (e) {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (token && user) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      // storage may be unavailable (private mode, etc.) — fail silently
    }
  }, [token, user, hydrated]);

  async function signup(name, email, phone, password) {
    const data = await apiSignup({ name, email, phone, password });
    setToken(data.token);
    setUser(data.user);
    return data;
  }

  // Step 1: verify credentials, get back an OTP challenge (no token yet).
  async function requestLogin(identifier, password) {
    return apiLogin({ identifier, password });
  }

  // Step 2: verify the OTP that was sent, completing the login.
  async function completeLogin(identifier, code) {
    const data = await apiVerifyLoginOtp({ identifier, code });
    setToken(data.token);
    setUser(data.user);
    return data;
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  const isAuthenticated = useMemo(() => Boolean(token && user), [token, user]);

  const value = { user, token, isAuthenticated, hydrated, signup, requestLogin, completeLogin, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
