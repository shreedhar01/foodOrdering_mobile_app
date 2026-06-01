import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { db } from "@/db";
import migrations from "../../drizzle/migrations";
import { Text } from "react-native";

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const { success, error } = useMigrations(db, migrations);

  if (error) return <Text>{error.message}</Text>;
  if (!success) return <Text>Loading database...</Text>;

  return <>{children}</>;
}
