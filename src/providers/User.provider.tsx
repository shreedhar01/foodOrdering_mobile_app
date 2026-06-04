import { getUser } from "@/db/repositeres/user.repositery";
import { User } from "@/validations/userDetail.validation";
import React, { createContext, useContext, useEffect, useState } from "react";

type InitialData = {
  user: User | null;
  isLoading: boolean;
};

const UserContext = createContext<InitialData | null>(null);

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("User data not set");
  }
  return context;
}

export default function UserProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    async function userDetail() {
      const detail = await getUser();
      if (detail) {
        setUser({
          ...detail,
          email: detail.email ?? "",
          phoneNumber: detail.phoneNumber ?? "",
        });
      }
      setIsLoading(false);
    }
    userDetail();
  }, []);
  return (
    <UserContext.Provider value={{ user, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}
