
import { createContext, useState, useEffect } from "react";

import {
  loginUser,
  registerUser,
  getUserById,
  getUsers
} from "../services/authApi";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check duplicate username
  const checkUsername = async (username) => {
    const users = await getUsers();

    return users.some(
      (user) =>
        user.username?.trim().toLowerCase() ===
        username.trim().toLowerCase()
    );
  };

  // Check duplicate email
  const checkEmail = async (email) => {
    const users = await getUsers();

    return users.some(
      (user) =>
        user.email?.trim().toLowerCase() ===
        email.trim().toLowerCase()
    );
  };

  // Login
  const login = async (email, password) => {
    const users = await loginUser(email, password);

    if (users.length === 0) {
      throw new Error("Invalid email or password");
    }

    const loggedInUser = users[0];

    localStorage.setItem("userId", loggedInUser.id);
    setUser(loggedInUser);

    return loggedInUser;
  };

  // Register
  const register = async (userData) => {
    return await registerUser(userData);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  // Fetch current user
  const fetchCurrentUser = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      setUser(null);
      return;
    }

    try {
      const currentUser = await getUserById(userId);
      setUser(currentUser);
    } catch (error) {
      localStorage.removeItem("userId");
      setUser(null);
    }
  };

  // Restore login after refresh
  useEffect(() => {
    const restoreUser = async () => {
      try {
        await fetchCurrentUser();
      } finally {
        setIsLoading(false);
      }
    };

    restoreUser();
  }, []);

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername,
        checkEmail
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
