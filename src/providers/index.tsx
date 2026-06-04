import QueryProvider from "@/providers/Query.provider";
import { DatabaseProvider } from "@/providers/Database.provider";
import React from "react";
import LocationProvider from "./Location.provider";
import UserProvider from "./User.provider";
import NotificationProvider from "./Notification.provider";

export default function RootProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NotificationProvider>
      <DatabaseProvider>
        <LocationProvider>
          <UserProvider>
            <QueryProvider>{children}</QueryProvider>
          </UserProvider>
        </LocationProvider>
      </DatabaseProvider>
    </NotificationProvider>
  );
}
