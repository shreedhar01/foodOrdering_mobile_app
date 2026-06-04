import ContextProvider from "@/providers/ContextProvider";
import { DatabaseProvider } from "@/providers/DatabaseProvider";
import React from "react";
import LocationProvider from "./Location.provider";

export default function RootProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <DatabaseProvider>
        <LocationProvider>
          <ContextProvider>{children}</ContextProvider>
        </LocationProvider>
      </DatabaseProvider>
    </>
  );
}
