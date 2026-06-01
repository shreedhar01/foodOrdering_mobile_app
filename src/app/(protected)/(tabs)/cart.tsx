import { globalStyle } from "@/style/global";
import { Text, View } from "react-native";

export default function order() {
  return (
    <View
      style={{
        ...globalStyle.containerNormal,
        paddingHorizontal: 24,
        paddingTop: 38,
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 16,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>Cart</Text>
    </View>
  );
}
