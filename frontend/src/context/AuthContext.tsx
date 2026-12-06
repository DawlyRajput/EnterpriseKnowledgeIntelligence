
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import api, { setAccessToken } from "../api/axios";

interface User {
  id: number;
  name: string;
  email: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore session when the application loads.
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const response = await api.post("/auth/refresh");

        setAccessToken(response.data.access_token);

        const userResponse = await api.get("/auth/me");

        setUser(userResponse.data);

      } catch {
        setAccessToken(null);
        setUser(null);

      } finally {
        setLoading(false);
      }
    };

    restoreSession();

    // Handle refresh-token failure from Axios interceptor.
    const handleUnauthorized = () => {
      setAccessToken(null);
      setUser(null);
    };

    window.addEventListener(
      "auth:unauthorized",
      handleUnauthorized
    );

    return () => {
      window.removeEventListener(
        "auth:unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  // Login
  const login = async (email: string, password: string) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    setAccessToken(response.data.access_token);

    const userResponse = await api.get("/auth/me");

    setUser(userResponse.data);
  };

  // Signup
  const signup = async (data: RegisterData) => {
    await api.post("/auth/register", data);

    // Automatically log in after successful registration.
    await login(data.email, data.password);
  };

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
