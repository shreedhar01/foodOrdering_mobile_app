import ContextProvider from "@/providers/ContextProvider";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <ContextProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </ContextProvider>
    </>
  );
}
