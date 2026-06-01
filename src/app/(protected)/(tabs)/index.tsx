import { colors, globalStyle } from "@/style/global";
import { Text, View } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AllCategories from "@/components/home/allCategories";
import PaginatedRecipes from "@/components/home/paginatedRecipes";

export default function index() {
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
      <AllCategories />
      <PaginatedRecipes />
    </View>
  );
}
