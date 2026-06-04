import ContextProvider from "@/providers/ContextProvider";
import { DatabaseProvider } from "@/providers/DatabaseProvider";
import React from "react";
import LocationProvider from "./Location.provider";
import UserProvider from "./User.provider";

export default function RootProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DatabaseProvider>
        <LocationProvider>
          <UserProvider>
            <ContextProvider>{children}</ContextProvider>
          </UserProvider>
        </LocationProvider>
      </DatabaseProvider>
    </>
  );
}
