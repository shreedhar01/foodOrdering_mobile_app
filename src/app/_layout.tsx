import ContextProvider from "@/providers/ContextProvider";
import { DatabaseProvider } from "@/providers/DatabaseProvider";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <DatabaseProvider>
        <ContextProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </ContextProvider>
      </DatabaseProvider>
    </>
  );
}
