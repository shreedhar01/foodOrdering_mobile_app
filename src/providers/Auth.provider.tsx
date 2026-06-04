import * as SecureStore from "expo-secure-store";
import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";

type AuthContextType = {
  authData: string;
  setAuthData: Dispatch<SetStateAction<string>>;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [authData, setAuthData] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadAuthData = async () => {
      try {
        const stored = await SecureStore.getItemAsync("auth");
        if (stored) {
          setAuthData(stored);
        }
      } catch (error) {
        console.error("Failed to load auth data", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadAuthData();
  }, []);

  useEffect(() => {
    const persistAuthData = async () => {
      if (authData === null) {
        await SecureStore.deleteItemAsync("auth");
      } else {
        await SecureStore.setItemAsync("auth", authData);
      }
    };
    persistAuthData();
  }, [authData]);

  return (
    <AuthContext.Provider value={{ authData, setAuthData, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
