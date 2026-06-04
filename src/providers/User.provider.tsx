import { getUser } from "@/db/repositeres/user.repositery";
import { User } from "@/validations/userDetail.validation";
import React, { createContext, useContext, useEffect, useState } from "react";

type InitialData = {
  user: User | null;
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
    }
    userDetail();
  }, []);
  return (
    <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>
  );
}
