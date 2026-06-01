import { colors } from "@/style/global";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Text, View } from "react-native";

export default function Delivery() {
  return (
    <View>
      <Text
        style={{
          color: colors.brandColor,
          fontWeight: "bold",
        }}
      >
        Delivery To
      </Text>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text style={{ opacity: 0.6, fontSize: 12 }}>Kathmandu, Nepal</Text>
        <MaterialIcons name="arrow-drop-down" size={24} color="black" />
      </View>
    </View>
  );
}
