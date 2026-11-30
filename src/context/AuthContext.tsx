import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "../types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
  resetPassword: (
    email: string,
    password: string
  ) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem("shoppe_user");

      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const saveUser = async (newUser: User) => {
    await AsyncStorage.setItem(
      "shoppe_user",
      JSON.stringify(newUser)
    );
    setUser(newUser);
  };

  const login = async (email: string, password: string) => {
    if (!email.includes("@") || password.length < 6) {
      return false;
    }

    try {
      const savedProfile = await AsyncStorage.getItem(
        "shoppe_profile"
      );

      const profile: User | null = savedProfile
        ? JSON.parse(savedProfile)
        : null;

      const newUser: User =
        profile && profile.email === email
          ? profile
          : {
              name: email.split("@")[0],
              email,
              phone: "",
            };

      await saveUser(newUser);
      return true;
    } catch {
      return false;
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    if (
      !name.trim() ||
      !email.includes("@") ||
      password.length < 6
    ) {
      return false;
    }

    try {
      const newUser: User = {
        name,
        email,
        phone: "",
      };

      await AsyncStorage.setItem(
        "shoppe_profile",
        JSON.stringify(newUser)
      );

      await saveUser(newUser);
      return true;
    } catch {
      return false;
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("shoppe_user");
    setUser(null);
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...data };

    await saveUser(updatedUser);

    await AsyncStorage.setItem(
      "shoppe_profile",
      JSON.stringify(updatedUser)
    );
  };

  const resetPassword = async (
    email: string,
    password: string
  ) => {
    return email.includes("@") && password.length >= 6;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}